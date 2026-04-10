const Home = () => (
  <main>
    {/* Hero Section */}
    <section className="hero-section">
      <div className="hero-content">
        <h1 className="brand-title">CORLETT CO.</h1>
        <p className="brand-tagline">LESS NOISE. MORE MEANING.</p>
        <button className="shop-now-btn">Shop Now</button>
      </div>
      <div className="hero-image">
        {/* Add model image here */}
      </div>
    </section>
    {/* Category Section */}
    <section className="category-section">
      <h2>Categories</h2>
      <div className="categories">
        <a href="/shop?category=Men">Men</a>
        <a href="/shop?category=Women">Women</a>
        <a href="/shop?category=Kids">Kids</a>
        <a href="/shop?category=Fragrances">Fragrances</a>
      </div>
    </section>
    {/* Featured Products */}
    <section className="featured-products">
      <h2>Featured Products</h2>
      {/* Product grid placeholder */}
    </section>
    {/* Brand Story */}
    <section className="brand-story">
      <h2>Our Story</h2>
      <p>Corlett Co. is a premium streetwear brand blending minimalist design with luxury quality. Our mission: less noise, more meaning. Discover fashion that speaks for itself.</p>
    </section>
    {/* Newsletter */}
    <section className="newsletter-section">
      <h2>Stay Updated</h2>
      <input type="email" placeholder="Your email" />
      <button>Subscribe</button>
    </section>
  </main>
);

export default Home;
