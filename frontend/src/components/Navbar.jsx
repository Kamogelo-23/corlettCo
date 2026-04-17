import { Link, NavLink } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/shop?category=Men', label: 'Men' },
  { to: '/shop?category=Women', label: 'Women' },
  { to: '/shop?category=Kids', label: 'Kids' },
  { to: '/shop?category=Fragrances', label: 'Fragrances' },
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' }
];

const Navbar = () => (
  <header className="navbar">
    <Link to="/" className="brand-mark">
      <span className="logo">CORLETT CO.</span>
      <span className="brand-kicker">Premium streetwear</span>
    </Link>

    <nav className="nav-links" aria-label="Primary navigation">
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          end={item.to === '/'}
        >
          {item.label}
        </NavLink>
      ))}
    </nav>

    <div className="nav-icons">
      <Link to="/shop" className="icon icon-btn" aria-label="Browse products">
        <span className="icon-symbol" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.7" />
            <path d="M16 16L20 20" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
        </span>
        <span className="icon-text">Shop</span>
      </Link>
      <Link to="/account" className="icon icon-btn" aria-label="Your account">
        <span className="icon-symbol" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.7" />
            <path d="M5 19C5.6 15.7 8.2 13.8 12 13.8C15.8 13.8 18.4 15.7 19 19" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
        </span>
        <span className="icon-text">Account</span>
      </Link>
      <Link to="/cart" className="icon icon-btn" aria-label="Your cart">
        <span className="icon-symbol" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 8.5H18L16.8 18H7.2L6 8.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
            <path d="M9 8.5V7.5C9 5.8 10.3 4.5 12 4.5C13.7 4.5 15 5.8 15 7.5V8.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
        </span>
        <span className="icon-text">Cart</span>
      </Link>
    </div>
  </header>
);

export default Navbar;
