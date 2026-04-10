import { useEffect, useMemo, useRef, useState } from 'react';
import { apiRequest, isAuthenticated, resolveProductImage } from '../lib/api';
import { clearGuestCart, getGuestCart, setGuestCart } from '../lib/cartStorage';
import { formatRand } from '../lib/currency';

const Cart = () => {
  const [items, setItems] = useState([]);
  const [email, setEmail] = useState(localStorage.getItem('userEmail') || '');
  const [status, setStatus] = useState('');
  const didVerifyRef = useRef(false);

  useEffect(() => {
    const loadCart = async () => {
      try {
        if (isAuthenticated()) {
          const guestItems = getGuestCart();
          if (guestItems.length) {
            await apiRequest('/cart/merge', {
              method: 'POST',
              body: { items: guestItems }
            });
            clearGuestCart();
          }

          const serverCart = await apiRequest('/cart', { method: 'GET' });
          const normalized = serverCart.map((item) => ({
            id: item.product_id,
            product_id: item.product_id,
            selected_size: item.selected_size || 'ONE_SIZE',
            name: item.name,
            image: item.image || '',
            price: item.price,
            quantity: item.quantity,
            stock: item.stock,
            is_active: item.is_active
          }));
          setItems(normalized);
        } else {
          setItems(getGuestCart());
        }
      } catch (error) {
        setStatus(error.message || 'Unable to load cart');
      }
    };

    loadCart();
  }, []);

  useEffect(() => {
    const verifyPayment = async () => {
      if (didVerifyRef.current) {
        return;
      }

      const params = new URLSearchParams(window.location.search);
      const reference = params.get('reference') || params.get('trxref');
      if (!reference) {
        return;
      }

      didVerifyRef.current = true;

      try {
        const data = await apiRequest('/paystack/verify', {
          method: 'POST',
          body: { reference }
        });

        clearGuestCart();

        if (isAuthenticated()) {
          const serverCart = await apiRequest('/cart', { method: 'GET' });
          const normalized = serverCart.map((item) => ({
            id: item.product_id,
            product_id: item.product_id,
            selected_size: item.selected_size || 'ONE_SIZE',
            name: item.name,
            image: item.image || '',
            price: item.price,
            quantity: item.quantity,
            stock: item.stock,
            is_active: item.is_active
          }));
          setItems(normalized);
        } else {
          setItems([]);
        }

        setStatus(`Payment confirmed. Order #${data.orderId} is now processing.`);

        const cleanUrl = `${window.location.pathname}`;
        window.history.replaceState({}, '', cleanUrl);
      } catch (error) {
        setStatus(error.message || 'Unable to verify payment.');
      }
    };

    verifyPayment();
  }, []);

  const persistGuest = (next) => {
    setItems(next);
    setGuestCart(next);
  };

  const loadServerCart = async () => {
    const serverCart = await apiRequest('/cart', { method: 'GET' });
    const normalized = serverCart.map((item) => ({
      id: item.product_id,
      product_id: item.product_id,
      selected_size: item.selected_size || 'ONE_SIZE',
      name: item.name,
      image: item.image || '',
      price: item.price,
      quantity: item.quantity,
      stock: item.stock,
      is_active: item.is_active
    }));
    setItems(normalized);
  };

  const total = useMemo(
    () => items.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 0), 0),
    [items]
  );

  const updateQty = async (id, selectedSize, quantity) => {
    const normalizedQty = Math.max(1, Number(quantity));

    try {
      if (isAuthenticated()) {
        await apiRequest('/cart/update', {
          method: 'PUT',
          body: { product_id: id, selected_size: selectedSize, quantity: normalizedQty }
        });
        await loadServerCart();
      } else {
        const next = items
          .map((item) => (
            item.product_id === id && item.selected_size === selectedSize
              ? { ...item, quantity: normalizedQty }
              : item
          ));
        persistGuest(next);
      }
    } catch (error) {
      setStatus(error.message || 'Unable to update quantity');
    }
  };

  const removeItem = async (id, selectedSize) => {
    try {
      if (isAuthenticated()) {
        await apiRequest('/cart/remove', {
          method: 'DELETE',
          body: { product_id: id, selected_size: selectedSize }
        });
        await loadServerCart();
      } else {
        persistGuest(items.filter((item) => !(item.product_id === id && item.selected_size === selectedSize)));
      }
    } catch (error) {
      setStatus(error.message || 'Unable to remove item');
    }
  };

  const handleCheckout = async () => {
    try {
      if (!items.length) {
        setStatus('Your cart is empty.');
        return;
      }

      if (!isAuthenticated()) {
        setStatus('Please log in first from Account page.');
        return;
      }

      const data = await apiRequest('/paystack/initialize', {
        method: 'POST',
        body: {
          email,
          items: items.map((item) => ({
            product_id: item.product_id,
            selected_size: item.selected_size,
            quantity: item.quantity,
            price: item.price
          }))
        }
      });

      window.location.href = data.authorization_url;
    } catch (error) {
      setStatus(error.message);
    }
  };

  return (
    <main>
      <h1>Your Cart</h1>
      {status ? <p className="status-text">{status}</p> : null}

      <section className="card-panel">
        <label className="label-text" htmlFor="checkout-email">Checkout Email</label>
        <input
          id="checkout-email"
          className="input-field"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </section>

      <section className="card-panel">
        {items.length ? items.map((item) => (
          <div key={`${item.product_id}-${item.selected_size}`} className="cart-row">
            <div>
              {resolveProductImage(item.image) ? (
                <img className="cart-thumb" src={resolveProductImage(item.image)} alt={item.name} loading="lazy" />
              ) : null}
              <strong>{item.name}</strong>
              <p>Size: {item.selected_size || 'ONE_SIZE'}</p>
              <p>{formatRand(item.price)}</p>
            </div>
            <input
              className="qty-input"
              type="number"
              min="1"
              value={item.quantity}
              onChange={(e) => updateQty(item.product_id, item.selected_size || 'ONE_SIZE', e.target.value)}
            />
            <button className="secondary-btn" onClick={() => removeItem(item.product_id, item.selected_size || 'ONE_SIZE')}>Remove</button>
          </div>
        )) : <p>No items in cart yet.</p>}

        <hr />
        <h3>Total: {formatRand(total)}</h3>
        <button className="primary-btn" onClick={handleCheckout}>Checkout with Paystack</button>
      </section>
    </main>
  );
};

export default Cart;
