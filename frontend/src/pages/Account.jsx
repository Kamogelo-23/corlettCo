import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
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
          <p className="muted-text">Create your profile once and enjoy a smoother, faster shopping experience every time you visit.</p>

          <ul className="account-benefits">
            <li className="account-benefit-item">
              <span className="benefit-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 7.5L12 3L20 7.5L12 12L4 7.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M4 16.5L12 21L20 16.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M4 7.5V16.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  <path d="M20 7.5V16.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  <path d="M12 12V21" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
              </span>
              <div className="benefit-copy">
                <strong>Track your orders in one place</strong>
                <p>See your order progress and purchase history whenever you need it.</p>
              </div>
            </li>
            <li className="account-benefit-item">
              <span className="benefit-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 3V7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  <path d="M6.3 5.3L8.9 7.9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  <path d="M3 11.9H7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  <path d="M17 11.9H21" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  <path d="M15.1 7.9L17.7 5.3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  <path d="M7.6 20V16.8C7.6 14.3 9.6 12.3 12.1 12.3H12.2C14.7 12.3 16.7 14.3 16.7 16.8V20" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M10.2 20H14.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
              </span>
              <div className="benefit-copy">
                <strong>Checkout faster next time</strong>
                <p>Your details are saved securely, so repeat orders are much quicker.</p>
              </div>
            </li>
            <li className="account-benefit-item">
              <span className="benefit-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 4.2C9.2 4.2 7 6.4 7 9.2V11.2C7 12.4 6.5 13.6 5.6 14.5L5 15.1C4.5 15.6 4.8 16.5 5.5 16.5H18.5C19.2 16.5 19.5 15.6 19 15.1L18.4 14.5C17.5 13.6 17 12.4 17 11.2V9.2C17 6.4 14.8 4.2 12 4.2Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M10.2 19C10.6 19.7 11.2 20 12 20C12.8 20 13.4 19.7 13.8 19" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
              </span>
              <div className="benefit-copy">
                <strong>Get updates on new drops and restocks</strong>
                <p>Be first to know when limited items launch or your size comes back.</p>
              </div>
            </li>
          </ul>

          <div className="help-note">
            <p className="eyebrow support-eyebrow">Support</p>
            <h3 className="help-note-title">Need account help?</h3>
            <p className="muted-text">We offer clear, respectful support for sign-in, payments, delivery updates, and account recovery.</p>
            <div className="support-grid">
              <a href="tel:+27769064532" className="support-item" aria-label="Call support at +27 76 906 4532">
                <span className="support-label">Phone</span>
                <strong>+27 76 906 4532</strong>
              </a>
              <a href="mailto:support@corlettco.com" className="support-item" aria-label="Email support at support@corlettco.com">
                <span className="support-label">Email</span>
                <strong>support@corlettco.com</strong>
              </a>
              <Link to="/contact" className="support-item" aria-label="Open full contact page">
                <span className="support-label">Contact page</span>
                <strong>See all support options</strong>
              </Link>
            </div>
            <p className="support-hours">Mon - Fri, 08:30 - 17:30 (CAT) • Same-business-day responses where possible.</p>
          </div>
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
