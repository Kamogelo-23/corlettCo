import { useEffect, useState } from 'react';
import { apiRequest } from '../lib/api';

const Account = () => {
  const [registerForm, setRegisterForm] = useState({ name: '', email: '', password: '' });
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [profile, setProfile] = useState(null);
  const [status, setStatus] = useState('');
  const [authMode, setAuthMode] = useState('login');

  const loadProfile = async () => {
    try {
      const data = await apiRequest('/auth/profile', { method: 'GET' });
      setProfile(data);
      localStorage.setItem('userEmail', data.email || '');
    } catch {
      setProfile(null);
    }
  };

  useEffect(() => {
    loadProfile();
  }, []);

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/auth/register', { method: 'POST', body: registerForm });
      setStatus('Account created. Please sign in to continue.');
      setRegisterForm({ name: '', email: '', password: '' });
      setAuthMode('login');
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
      setStatus('You are signed in. Welcome back.');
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
    setStatus('You have signed out.');
  };

  return (
    <main className="page page-simple">
      <section className="page-hero compact">
        <div>
          <p className="eyebrow">Account</p>
          <h1>Welcome. Let us get you shopping.</h1>
          <p className="hero-text">Create an account in under a minute, or sign in to track your orders and checkout faster.</p>
        </div>
      </section>

      {status ? <p className="status-text">{status}</p> : null}

      <section className="account-shell">
        <aside className="card-panel account-intro">
          <h2>Why create an account?</h2>
          <ul>
            <li>Track your orders in one place.</li>
            <li>Checkout faster next time.</li>
            <li>Get updates on new drops and restocks.</li>
          </ul>
          <p className="muted-text">Need help? Use the contact page and we will assist you quickly.</p>
        </aside>

        <section className="card-panel auth-card" aria-label="Sign in or sign up form">
          <div className="auth-switch" role="tablist" aria-label="Account actions">
            <button
              type="button"
              role="tab"
              aria-selected={authMode === 'login'}
              className={`secondary-btn tab-btn${authMode === 'login' ? ' active' : ''}`}
              onClick={() => setAuthMode('login')}
            >
              Sign in
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={authMode === 'register'}
              className={`secondary-btn tab-btn${authMode === 'register' ? ' active' : ''}`}
              onClick={() => setAuthMode('register')}
            >
              Create account
            </button>
          </div>

          {authMode === 'register' ? (
            <form onSubmit={handleRegister}>
              <h2>Create your account</h2>
              <p className="muted-text">Enter your details below. We will keep your information private and secure.</p>

              <div className="form-row">
                <label className="input-label" htmlFor="register-name">Full name</label>
                <input
                  id="register-name"
                  className="input-field"
                  placeholder="e.g. Thandi Ndlovu"
                  value={registerForm.name}
                  onChange={(e) => setRegisterForm({ ...registerForm, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-row">
                <label className="input-label" htmlFor="register-email">Email address</label>
                <input
                  id="register-email"
                  className="input-field"
                  placeholder="you@example.com"
                  type="email"
                  value={registerForm.email}
                  onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
                  required
                />
              </div>

              <div className="form-row">
                <label className="input-label" htmlFor="register-password">Password</label>
                <input
                  id="register-password"
                  className="input-field"
                  placeholder="At least 6 characters"
                  type="password"
                  value={registerForm.password}
                  onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
                  required
                  minLength={6}
                />
                <small className="input-help">Use something memorable but hard for others to guess.</small>
              </div>

              <button className="primary-btn" type="submit">Create my account</button>
            </form>
          ) : (
            <form onSubmit={handleLogin}>
              <h2>Sign in to your account</h2>
              <p className="muted-text">Welcome back. Enter your details to continue shopping.</p>

              <div className="form-row">
                <label className="input-label" htmlFor="login-email">Email address</label>
                <input
                  id="login-email"
                  className="input-field"
                  placeholder="you@example.com"
                  type="email"
                  value={loginForm.email}
                  onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                  required
                />
              </div>

              <div className="form-row">
                <label className="input-label" htmlFor="login-password">Password</label>
                <input
                  id="login-password"
                  className="input-field"
                  placeholder="Your password"
                  type="password"
                  value={loginForm.password}
                  onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                  required
                />
              </div>

              <button className="primary-btn" type="submit">Sign in</button>
            </form>
          )}
        </section>
      </section>

      <section className="card-panel profile-card">
        <h2>Profile</h2>
        {profile ? (
          <>
            <p><strong>Name:</strong> {profile.name}</p>
            <p><strong>Email:</strong> {profile.email}</p>
            <p><strong>Member since:</strong> {new Date(profile.created_at).toLocaleDateString()}</p>
            <button className="secondary-btn" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <p>Sign in above to view your profile and order history.</p>
        )}
      </section>
    </main>
  );
};

export default Account;
