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
      <span className="brand-kicker">Premium streetwear</span>
      <span className="logo">CORLETT CO.</span>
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
        <span className="icon-symbol" aria-hidden="true">🔎</span>
        <span className="icon-text">Shop</span>
      </Link>
      <Link to="/account" className="icon icon-btn" aria-label="Your account">
        <span className="icon-symbol" aria-hidden="true">👤</span>
        <span className="icon-text">Account</span>
      </Link>
      <Link to="/cart" className="icon icon-btn" aria-label="Your cart">
        <span className="icon-symbol" aria-hidden="true">🛍️</span>
        <span className="icon-text">Cart</span>
      </Link>
    </div>
  </header>
);

export default Navbar;
