import { useEffect, useMemo, useRef, useState } from 'react';
import { apiRequest } from '../lib/api';
import { formatRand } from '../lib/money';

const Cart = () => {
  const [items, setItems] = useState([]);
  const [email, setEmail] = useState(localStorage.getItem('userEmail') || '');
  const [status, setStatus] = useState('');
  const didVerifyRef = useRef(false);

  useEffect(() => {
    const saved = localStorage.getItem('cartItems');
    setItems(saved ? JSON.parse(saved) : []);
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

        localStorage.removeItem('cartItems');
        setItems([]);
        setStatus(`Payment confirmed. Order #${data.orderId} is now processing.`);

        const cleanUrl = `${window.location.pathname}`;
        window.history.replaceState({}, '', cleanUrl);
      } catch (error) {
        setStatus(error.message || 'Unable to verify payment.');
      }
    };

    verifyPayment();
  }, []);

  const persist = (next) => {
    setItems(next);
    localStorage.setItem('cartItems', JSON.stringify(next));
  };

  const total = useMemo(
    () => items.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 0), 0),
    [items]
  );

  const updateQty = (id, quantity) => {
    const next = items
      .map((item) => (item.id === id ? { ...item, quantity: Math.max(1, Number(quantity)) } : item));
    persist(next);
  };

  const removeItem = (id) => {
    persist(items.filter((item) => item.id !== id));
  };

  const handleCheckout = async () => {
    try {
      if (!items.length) {
        setStatus('Your cart is empty.');
        return;
      }

      if (!localStorage.getItem('token')) {
        setStatus('Please log in first from Account page.');
        return;
      }

      const data = await apiRequest('/paystack/initialize', {
        method: 'POST',
        body: { email, items }
      });

      window.location.href = data.authorization_url;
    } catch (error) {
      setStatus(error.message);
    }
  };

  return (
    <main className="page page-cart">
      <section className="page-hero compact">
        <div>
          <p className="eyebrow">Checkout</p>
          <h1>Your cart</h1>
          <p className="hero-text">Review your items, confirm your email, and continue to secure payment.</p>
        </div>
      </section>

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
          <div key={item.id} className="cart-row">
            <div>
              <strong>{item.name}</strong>
              <p>{formatRand(item.price)}</p>
            </div>
            <input
              className="qty-input"
              type="number"
              min="1"
              value={item.quantity}
              onChange={(e) => updateQty(item.id, e.target.value)}
            />
            <button className="secondary-btn" onClick={() => removeItem(item.id)}>Remove</button>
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
