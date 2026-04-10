import { useEffect, useState } from 'react';
import { apiRequest, getApiBase, getToken } from '../lib/api';

const initialForm = {
  name: '',
  description: '',
  price: '',
  category: 'Men',
  brand: '',
  size: '',
  is_active: true,
  stock: ''
};

const Admin = () => {
  const [form, setForm] = useState(initialForm);
  const [image, setImage] = useState(null);
  const [csvFile, setCsvFile] = useState(null);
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
      body.append('brand', form.brand);
      body.append('size', form.size);
      body.append('is_active', form.is_active ? 1 : 0);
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
      loadInventory();
    } catch (error) {
      setStatus(error.message);
    }
  };

  const toggleOutOfStock = async (item) => {
    try {
      await apiRequest('/inventory/update', {
        method: 'PUT',
        body: {
          product_id: item.id,
          stock: Number(item.stock),
          out_of_stock: item.is_active ? 1 : 0
        }
      });
      setStatus(item.is_active ? 'Product hidden from storefront.' : 'Product visible on storefront.');
      loadInventory();
    } catch (error) {
      setStatus(error.message);
    }
  };

  const uploadInventoryCsv = async () => {
    try {
      if (!csvFile) {
        setStatus('Choose a CSV file first.');
        return;
      }

      const token = getToken();
      if (!token) {
        setStatus('Admin login required.');
        return;
      }

      const body = new FormData();
      body.append('file', csvFile);

      const response = await fetch(`${getApiBase()}/inventory/update`, {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`
        },
        body
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'CSV upload failed');
      }

      setStatus(`CSV inventory update completed (${data.updated || 0} rows).`);
      setCsvFile(null);
      loadInventory();
    } catch (error) {
      setStatus(error.message);
    }
  };

  return (
    <main>
      <h1>Admin Dashboard</h1>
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
        <input className="input-field" placeholder="Brand (e.g. Nike)" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} />
        <input className="input-field" placeholder="Size list (e.g. S,M,L)" value={form.size} onChange={(e) => setForm({ ...form, size: e.target.value })} />
        <input className="input-field" placeholder="Stock" type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
        <label className="label-text">
          <input
            type="checkbox"
            checked={form.is_active}
            onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
          />
          {' '}Visible in shop
        </label>
        <input className="input-field" type="file" accept="image/*" onChange={(e) => setImage(e.target.files?.[0] || null)} />
        <button className="primary-btn" type="submit">Create Product</button>
      </form>

      <section className="card-panel">
        <h2>Bulk CSV Stock Update</h2>
        <p>CSV headers: product_id,stock,out_of_stock (or is_active)</p>
        <input className="input-field" type="file" accept=".csv,text/csv" onChange={(e) => setCsvFile(e.target.files?.[0] || null)} />
        <button className="secondary-btn" onClick={uploadInventoryCsv}>Upload CSV</button>
      </section>

      <section className="card-panel">
        <h2>Inventory Management</h2>
        {inventory.length ? inventory.map((item) => (
          <div className="inventory-row" key={item.id}>
            <span>{item.name} ({item.is_active ? 'Visible' : 'Hidden'})</span>
            <input
              className="qty-input"
              type="number"
              defaultValue={item.stock}
              onBlur={(e) => updateInventory(item.id, e.target.value)}
            />
            <button className="secondary-btn" onClick={() => toggleOutOfStock(item)}>
              {item.is_active ? 'Mark Out of Stock' : 'Mark In Stock'}
            </button>
          </div>
        )) : <p>No inventory items found.</p>}
      </section>
    </main>
  );
};

export default Admin;
