import { useEffect, useState } from 'react';
import { apiRequest, getApiBase, getToken } from '../lib/api';

const initialForm = {
  name: '',
  description: '',
  price: '',
  category: 'Men',
  stock: ''
};

const Admin = () => {
  const [form, setForm] = useState(initialForm);
  const [image, setImage] = useState(null);
  const [inventory, setInventory] = useState([]);
  const [status, setStatus] = useState('');

  const loadInventory = async () => {
    try {
      const data = await apiRequest('/inventory', { method: 'GET' });
      setInventory(data);
    } catch (error) {
      setStatus(error.message);
    }
  };

  useEffect(() => {
    if (getToken()) {
      loadInventory();
    }
  }, []);

  const handleProductCreate = async (e) => {
    e.preventDefault();
    try {
      const token = getToken();
      if (!token) {
        setStatus('Admin login required.');
        return;
      }

      const body = new FormData();
      body.append('name', form.name);
      body.append('description', form.description);
      body.append('price', form.price);
      body.append('category', form.category);
      body.append('stock', form.stock || 0);
      if (image) body.append('image', image);

      const response = await fetch(`${getApiBase()}/products`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`
        },
        body
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to create product');
      }

      setStatus('Product created successfully.');
      setForm(initialForm);
      setImage(null);
      loadInventory();
    } catch (error) {
      setStatus(error.message);
    }
  };

  const updateInventory = async (productId, stock) => {
    try {
      await apiRequest('/inventory/update', {
        method: 'PUT',
        body: { product_id: productId, stock: Number(stock) }
      });
      setStatus('Inventory updated.');
    } catch (error) {
      setStatus(error.message);
    }
  };

  return (
    <main className="page page-simple">
      <section className="page-hero compact">
        <div>
          <p className="eyebrow">Admin</p>
          <h1>Manage products and inventory.</h1>
          <p className="hero-text">Create new listings, update stock, and keep the store current.</p>
        </div>
      </section>

      {status ? <p className="status-text">{status}</p> : null}

      <form className="card-panel" onSubmit={handleProductCreate}>
        <h2>Add Product</h2>
        <input className="input-field" placeholder="Product Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <textarea className="input-field" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <input className="input-field" placeholder="Price" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
        <select className="input-field" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
          <option>Men</option>
          <option>Women</option>
          <option>Kids</option>
          <option>Fragrances</option>
        </select>
        <input className="input-field" placeholder="Stock" type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
        <input className="input-field" type="file" accept="image/*" onChange={(e) => setImage(e.target.files?.[0] || null)} />
        <button className="primary-btn" type="submit">Create Product</button>
      </form>

      <section className="card-panel">
        <h2>Inventory Management</h2>
        {inventory.length ? inventory.map((item) => (
          <div className="inventory-row" key={item.id}>
            <span>{item.name}</span>
            <input
              className="qty-input"
              type="number"
              defaultValue={item.stock}
              onBlur={(e) => updateInventory(item.id, e.target.value)}
            />
          </div>
        )) : <p>No inventory items found.</p>}
      </section>
    </main>
  );
};

export default Admin;
