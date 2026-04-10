import { useEffect, useState } from 'react';
import { apiRequest } from '../lib/api';
import { clearGuestCart, getGuestCart } from '../lib/cartStorage';
import { formatRand } from '../lib/currency';

const Account = () => {
  const [registerForm, setRegisterForm] = useState({ name: '', email: '', password: '' });
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [profile, setProfile] = useState(null);
  const [orders, setOrders] = useState([]);
  const [status, setStatus] = useState('');

  const loadProfile = async () => {
    try {
      const data = await apiRequest('/auth/profile', { method: 'GET' });
      setProfile(data);
      localStorage.setItem('userEmail', data.email || '');

      const orderData = await apiRequest('/orders', { method: 'GET' });
      setOrders(orderData);
    } catch {
      setProfile(null);
      setOrders([]);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/auth/register', { method: 'POST', body: registerForm });
      setStatus('Registration successful. Please log in.');
      setRegisterForm({ name: '', email: '', password: '' });
    } catch (error) {
      setStatus(error.message);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const data = await apiRequest('/auth/login', { method: 'POST', body: loginForm });
      localStorage.setItem('token', data.token);
      localStorage.setItem('userEmail', loginForm.email);

      const guestItems = getGuestCart();
      if (guestItems.length) {
        await apiRequest('/cart/merge', {
          method: 'POST',
          body: { items: guestItems }
        });
        clearGuestCart();
      }

      setStatus('Login successful.');
      setLoginForm({ email: '', password: '' });
      await loadProfile();
    } catch (error) {
      setStatus(error.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userEmail');
    setProfile(null);
    setOrders([]);
    setStatus('Logged out.');
  };

  return (
    <main>
      <h1>Account</h1>
      {status ? <p className="status-text">{status}</p> : null}

      <section className="panel-grid">
        <form className="card-panel" onSubmit={handleRegister}>
          <h2>Register</h2>
          <input
            className="input-field"
            placeholder="Name"
            value={registerForm.name}
            onChange={(e) => setRegisterForm({ ...registerForm, name: e.target.value })}
          />
          <input
            className="input-field"
            placeholder="Email"
            type="email"
            value={registerForm.email}
            onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
          />
          <input
            className="input-field"
            placeholder="Password"
            type="password"
            value={registerForm.password}
            onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
          />
          <button className="primary-btn" type="submit">Create Account</button>
        </form>

        <form className="card-panel" onSubmit={handleLogin}>
          <h2>Login</h2>
          <input
            className="input-field"
            placeholder="Email"
            type="email"
            value={loginForm.email}
            onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
          />
          <input
            className="input-field"
            placeholder="Password"
            type="password"
            value={loginForm.password}
            onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
          />
          <button className="primary-btn" type="submit">Sign In</button>
        </form>
      </section>

      <section className="card-panel">
        <h2>Profile</h2>
        {profile ? (
          <>
            <p>Name: {profile.name}</p>
            <p>Email: {profile.email}</p>
            <p>Member Since: {new Date(profile.created_at).toLocaleDateString()}</p>
            <button className="secondary-btn" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <p>Log in to view your profile and order history.</p>
        )}
      </section>

      <section className="card-panel">
        <h2>Order History</h2>
        {!profile ? <p>Sign in to view previous orders.</p> : null}

        {profile && !orders.length ? <p>You have no orders yet.</p> : null}

        {profile && orders.length ? orders.map((order) => (
          <article key={order.id} className="order-history-card">
            <h3>Order #{order.id}</h3>
            <p>Status: <strong>{order.status || 'Processing'}</strong></p>
            <p>Paid At: {order.paid_at ? new Date(order.paid_at).toLocaleString() : 'Not paid yet'}</p>
            <p>Total: {formatRand(order.total_price)}</p>
            <div>
              {(order.items || []).map((item) => (
                <p key={`${order.id}-${item.product_id}-${item.selected_size || 'ONE_SIZE'}`}>
                  {item.name} ({item.selected_size || 'ONE_SIZE'}) x {item.quantity} - {formatRand(item.price)}
                </p>
              ))}
            </div>
          </article>
        )) : null}
      </section>
    </main>
  );
};

export default Account;
