import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { apiRequest, isAuthenticated, resolveProductImage } from '../lib/api';
import { getGuestCart, setGuestCart } from '../lib/cartStorage';
import { formatRand } from '../lib/currency';

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState({});
  const [status, setStatus] = useState('');

  const getSizeOptions = (product) => {
    const sizes = String(product.size || '')
      .split(',')
      .map((size) => size.trim().toUpperCase())
      .filter(Boolean);

    return sizes.length ? sizes : ['ONE_SIZE'];
  };

  const filters = useMemo(
    () => ({
      category: searchParams.get('category') || '',
      size: searchParams.get('size') || '',
      minPrice: searchParams.get('min_price') || '',
      maxPrice: searchParams.get('max_price') || '',
      sort: searchParams.get('sort') || 'newest'
    }),
    [searchParams]
  );

  const setFilter = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next);
  };

  const clearFilters = () => {
    setSearchParams({});
  };

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const query = new URLSearchParams();
        if (filters.category) query.set('category', filters.category);
        if (filters.size) query.set('size', filters.size);
        if (filters.minPrice) query.set('min_price', filters.minPrice);
        if (filters.maxPrice) query.set('max_price', filters.maxPrice);
        if (filters.sort) query.set('sort', filters.sort);

        const queryString = query.toString() ? `?${query.toString()}` : '';
        const data = await apiRequest(`/products${queryString}`, { method: 'GET' });
        setProducts(data);
        setStatus('');
      } catch (error) {
        setStatus(error.message);
      }
    };

    loadProducts();
  }, [filters]);

  const addToCart = async (product) => {
    const sizeOptions = getSizeOptions(product);
    const selectedSize = selectedSizes[product.id] || sizeOptions[0];

    if (!selectedSize) {
      setStatus(`Please select a size for ${product.name}.`);
      return;
    }

    try {
      if (isAuthenticated()) {
        await apiRequest('/cart/add', {
          method: 'POST',
          body: { product_id: product.id, quantity: 1, selected_size: selectedSize }
        });
      } else {
        const saved = getGuestCart();
        const existing = saved.find((item) => item.product_id === product.id && item.selected_size === selectedSize);
        let next;

        if (existing) {
          next = saved.map((item) =>
            item.product_id === product.id && item.selected_size === selectedSize
              ? { ...item, quantity: item.quantity + 1 }
              : item
          );
        } else {
          next = [
            ...saved,
            {
              id: product.id,
              product_id: product.id,
              selected_size: selectedSize,
              name: product.name,
              image: product.image || '',
              price: product.price,
              quantity: 1
            }
          ];
        }

        setGuestCart(next);
      }

      setStatus(`${product.name} (${selectedSize}) added to cart.`);
    } catch (error) {
      setStatus(error.message || 'Unable to add item to cart');
    }
  };

  return (
    <main>
      <h1>{filters.category ? `${filters.category} Collection` : 'Shop All Products'}</h1>
      {status ? <p className="status-text">{status}</p> : null}

      <section className="shop-layout">
        <aside className="filter-sidebar card-panel">
          <h2>Filters</h2>

          <label className="label-text" htmlFor="filter-category">Category</label>
          <select
            id="filter-category"
            className="input-field"
            value={filters.category}
            onChange={(e) => setFilter('category', e.target.value)}
          >
            <option value="">All</option>
            <option value="Men">Men</option>
            <option value="Women">Women</option>
            <option value="Kids">Kids</option>
            <option value="Fragrances">Fragrances</option>
          </select>

          <label className="label-text" htmlFor="filter-size">Size</label>
          <select
            id="filter-size"
            className="input-field"
            value={filters.size}
            onChange={(e) => setFilter('size', e.target.value)}
          >
            <option value="">All</option>
            <option value="XS">XS</option>
            <option value="S">S</option>
            <option value="M">M</option>
            <option value="L">L</option>
            <option value="XL">XL</option>
            <option value="XXL">XXL</option>
          </select>

          <label className="label-text" htmlFor="filter-min">Min Price</label>
          <input
            id="filter-min"
            className="input-field"
            type="number"
            min="0"
            value={filters.minPrice}
            onChange={(e) => setFilter('min_price', e.target.value)}
          />

          <label className="label-text" htmlFor="filter-max">Max Price</label>
          <input
            id="filter-max"
            className="input-field"
            type="number"
            min="0"
            value={filters.maxPrice}
            onChange={(e) => setFilter('max_price', e.target.value)}
          />

          <label className="label-text" htmlFor="filter-sort">Sort</label>
          <select
            id="filter-sort"
            className="input-field"
            value={filters.sort}
            onChange={(e) => setFilter('sort', e.target.value)}
          >
            <option value="newest">Newest</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="name_asc">Name: A-Z</option>
            <option value="name_desc">Name: Z-A</option>
            <option value="stock_desc">Popular (Stock)</option>
          </select>

          <button className="secondary-btn" onClick={clearFilters}>Reset Filters</button>
        </aside>

        <div className="product-grid">
          {products.length ? products.map((product) => (
          <article key={product.id} className="product-card">
            {(() => {
              const sizeOptions = getSizeOptions(product);
              const selectedSize = selectedSizes[product.id] || sizeOptions[0];

              return (
                <>
            {resolveProductImage(product.image) ? (
              <img
                className="product-image"
                src={resolveProductImage(product.image)}
                alt={product.name}
                loading="lazy"
              />
            ) : (
              <div className="product-image product-image-placeholder">No image</div>
            )}
            <h3>{product.name}</h3>
            <p>{product.category}</p>
            <p>{product.brand || 'Corlett Co.'}</p>
            <p>Sizes: {sizeOptions.join(', ')}</p>
            <label className="label-text" htmlFor={`size-${product.id}`}>Choose Size</label>
            <select
              id={`size-${product.id}`}
              className="input-field"
              value={selectedSize}
              onChange={(e) => setSelectedSizes((prev) => ({ ...prev, [product.id]: e.target.value }))}
            >
              {sizeOptions.map((size) => (
                <option key={`${product.id}-${size}`} value={size}>{size}</option>
              ))}
            </select>
            <p>{formatRand(product.price)}</p>
            <button className="primary-btn" onClick={() => addToCart(product)}>Add to Cart</button>
                </>
              );
            })()}
          </article>
          )) : <p>No products found for these filters.</p>}
        </div>
      </section>
    </main>
  );
};

export default Shop;
