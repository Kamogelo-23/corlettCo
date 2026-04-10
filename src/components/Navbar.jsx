const Navbar = () => (
  <nav className="navbar">
    <div className="logo">CORLETT CO.</div>
    <ul className="nav-links">
      <li><a href="/">Home</a></li>
      <li><a href="/shop?category=Men">Men</a></li>
      <li><a href="/shop?category=Women">Women</a></li>
      <li><a href="/shop?category=Kids">Kids</a></li>
      <li><a href="/shop?category=Fragrances">Fragrances</a></li>
      <li><a href="/shop">Shop</a></li>
      <li><a href="/about">About</a></li>
      <li><a href="/contact">Contact</a></li>
    </ul>
    <div className="nav-icons">
      <a href="/search" className="icon">🔍</a>
      <a href="/account" className="icon">👤</a>
      <a href="/cart" className="icon">🛒</a>
    </div>
  </nav>
);

export default Navbar;
