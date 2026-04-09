import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { apiRequest } from '../lib/api';
import { formatRand } from '../lib/money';

const Shop = () => {
  const location = useLocation();
  const [products, setProducts] = useState([]);
  const [sortBy, setSortBy] = useState('latest');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');

  const category = useMemo(() => new URLSearchParams(location.search).get('category') || '', [location.search]);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const query = category ? `?category=${encodeURIComponent(category)}` : '';
        const data = await apiRequest(`/products${query}`, { method: 'GET' });
        setProducts(data);
      } catch (error) {
        setStatus(error.message);
      }
    };

    loadProducts();
  }, [category]);

  const sortedProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const name = String(product.name || '').toLowerCase();
      const productCategory = String(product.category || '').toLowerCase();
      const searchValue = search.toLowerCase();

      return !searchValue || name.includes(searchValue) || productCategory.includes(searchValue);
    });

    const copy = [...filtered];
    if (sortBy === 'price-asc') copy.sort((a, b) => Number(a.price) - Number(b.price));
    if (sortBy === 'price-desc') copy.sort((a, b) => Number(b.price) - Number(a.price));
    if (sortBy === 'popular') copy.sort((a, b) => Number(b.stock) - Number(a.stock));
    return copy;
  }, [products, search, sortBy]);

  const addToCart = (product) => {
    const saved = JSON.parse(localStorage.getItem('cartItems') || '[]');
    const existing = saved.find((item) => item.id === product.id);
    let next;

    if (existing) {
      next = saved.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
    } else {
      next = [...saved, { id: product.id, name: product.name, price: product.price, quantity: 1 }];
    }

    localStorage.setItem('cartItems', JSON.stringify(next));
    setStatus(`${product.name} added to cart.`);
  };

  return (
    <main className="page page-shop">
      <section className="page-hero">
        <div>
          <p className="eyebrow">Collection</p>
          <h1>{category ? `${category} Collection` : 'Shop all products'}</h1>
          <p className="hero-text">Browse the latest garments, filter by collection, and refine by price or popularity.</p>
        </div>
        <div className="shop-controls">
          <input
            className="input-field"
            type="search"
            placeholder="Search products or categories"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select id="sort" className="input-field" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="latest">Latest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="popular">Popular</option>
          </select>
        </div>
      </section>

      {status ? <p className="status-text">{status}</p> : null}

      <section className="product-grid full-grid">
        {sortedProducts.length ? sortedProducts.map((product) => (
          <article key={product.id} className="product-card">
            <div className="product-image-placeholder" />
            <h3>{product.name}</h3>
            <p>{product.category}</p>
            <p>{formatRand(product.price)}</p>
            <div className="card-actions">
              <button className="primary-btn" onClick={() => addToCart(product)}>Add to Cart</button>
            </div>
          </article>
        )) : <p className="empty-state">No products found.</p>}
      </section>
    </main>
  );
};

export default Shop;
