import { useEffect, useState } from 'react';
import { apiRequest } from '../lib/api';

const Account = () => {
  const [registerForm, setRegisterForm] = useState({ name: '', email: '', phoneNumber: '', pin: '', confirmPin: '' });
  const [loginForm, setLoginForm] = useState({ email: '', pin: '' });
  const [profile, setProfile] = useState(null);
  const [status, setStatus] = useState('');
  const [authMode, setAuthMode] = useState('login');
  const [showRegisterPin, setShowRegisterPin] = useState(true);
  const [showRegisterConfirmPin, setShowRegisterConfirmPin] = useState(true);
  const [showLoginPin, setShowLoginPin] = useState(true);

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
    if (registerForm.pin !== registerForm.confirmPin) {
      setStatus('PINs do not match. Please check both entries.');
      return;
    }

    try {
      await apiRequest('/auth/register', {
        method: 'POST',
        body: {
          name: registerForm.name,
          email: registerForm.email,
          phoneNumber: registerForm.phoneNumber,
          pin: registerForm.pin,
          confirmPin: registerForm.confirmPin,
        },
      });
      setStatus('Account created. Please sign in to continue.');
      setRegisterForm({ name: '', email: '', phoneNumber: '', pin: '', confirmPin: '' });
      setShowRegisterPin(true);
      setShowRegisterConfirmPin(true);
      setAuthMode('login');
    } catch (error) {
      setStatus(error.message);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const data = await apiRequest('/auth/login', {
        method: 'POST',
        body: {
          email: loginForm.email,
          pin: loginForm.pin,
        },
      });
      localStorage.setItem('token', data.token);
      localStorage.setItem('userEmail', loginForm.email);
      setStatus('You are signed in. Welcome back.');
      setLoginForm({ email: '', pin: '' });
      setShowLoginPin(true);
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
                <label className="input-label" htmlFor="register-phone">Phone number</label>
                <input
                  id="register-phone"
                  className="input-field"
                  placeholder="e.g. 082 123 4567"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  value={registerForm.phoneNumber}
                  onChange={(e) => setRegisterForm({ ...registerForm, phoneNumber: e.target.value })}
                  required
                />
              </div>

              <div className="form-row">
                <label className="input-label" htmlFor="register-pin">PIN</label>
                <div className="input-with-action">
                  <input
                    id="register-pin"
                    className="input-field"
                    placeholder="Enter a 4 to 6 digit PIN"
                    type={showRegisterPin ? 'text' : 'password'}
                    inputMode="numeric"
                    autoComplete="new-password"
                    value={registerForm.pin}
                    onChange={(e) => setRegisterForm({ ...registerForm, pin: e.target.value })}
                    required
                    minLength={4}
                    maxLength={6}
                  />
                  <button
                    type="button"
                    className="secondary-btn pin-toggle-btn"
                    onClick={() => setShowRegisterPin((value) => !value)}
                  >
                    {showRegisterPin ? 'Hide' : 'Show'}
                  </button>
                </div>
                <small className="input-help">Your PIN is visible while you type so you can check it before continuing.</small>
              </div>

              <div className="form-row">
                <label className="input-label" htmlFor="register-confirm-pin">Confirm PIN</label>
                <div className="input-with-action">
                  <input
                    id="register-confirm-pin"
                    className="input-field"
                    placeholder="Type the same PIN again"
                    type={showRegisterConfirmPin ? 'text' : 'password'}
                    inputMode="numeric"
                    autoComplete="new-password"
                    value={registerForm.confirmPin}
                    onChange={(e) => setRegisterForm({ ...registerForm, confirmPin: e.target.value })}
                    required
                    minLength={4}
                    maxLength={6}
                  />
                  <button
                    type="button"
                    className="secondary-btn pin-toggle-btn"
                    onClick={() => setShowRegisterConfirmPin((value) => !value)}
                  >
                    {showRegisterConfirmPin ? 'Hide' : 'Show'}
                  </button>
                </div>
                <small className="input-help">Re-enter the PIN so we can confirm it matches.</small>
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
                <label className="input-label" htmlFor="login-pin">PIN</label>
                <div className="input-with-action">
                  <input
                    id="login-pin"
                    className="input-field"
                    placeholder="Your PIN"
                    type={showLoginPin ? 'text' : 'password'}
                    inputMode="numeric"
                    autoComplete="current-password"
                    value={loginForm.pin}
                    onChange={(e) => setLoginForm({ ...loginForm, pin: e.target.value })}
                    required
                  />
                  <button
                    type="button"
                    className="secondary-btn pin-toggle-btn"
                    onClick={() => setShowLoginPin((value) => !value)}
                  >
                    {showLoginPin ? 'Hide' : 'Show'}
                  </button>
                </div>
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
            <p><strong>Phone:</strong> {profile.phone_number || 'Not provided'}</p>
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
