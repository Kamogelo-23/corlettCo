import { Link } from 'react-router-dom';
import { formatRand } from '../lib/money';

const featuredDrops = [
  {
    title: 'Signature Hoodie',
    price: 78,
    detail: 'Heavyweight fleece with a sharp box fit.'
  },
  {
    title: 'Studio Tee',
    price: 42,
    detail: 'Soft cotton staple for clean layering.'
  },
  {
    title: 'Tailored Cargo',
    price: 96,
    detail: 'Relaxed utility trousers with a premium finish.'
  }
];

const categories = ['Men', 'Women', 'Kids', 'Fragrances'];

const Home = () => (
  <main className="page page-home">
    <section className="hero-section full-bleed">
      <div className="hero-copy">
        <p className="eyebrow">CORLETT CO. / 2026 DROP</p>
        <h1>Luxury streetwear for a cleaner silhouette.</h1>
        <p className="hero-text">
          Built around minimal design, premium fabrics, and statement pieces that work from day to night.
        </p>
        <div className="hero-actions">
          <Link to="/shop" className="primary-btn hero-btn">Shop Collection</Link>
          <Link to="/about" className="secondary-btn hero-btn">Explore Story</Link>
        </div>
        <div className="hero-stats">
          <div><strong>120+</strong><span>Premium pieces</span></div>
          <div><strong>24/7</strong><span>Support</span></div>
          <div><strong>Worldwide</strong><span>Shipping</span></div>
        </div>
      </div>
      <div className="hero-panel">
        <div className="hero-orb hero-orb-a" />
        <div className="hero-orb hero-orb-b" />
        <div className="hero-card">
          <p>Featured look</p>
          <h2>Monochrome layers with structured textures.</h2>
          <span>Drop 04 · Available now</span>
        </div>
      </div>
    </section>

    <section className="section-grid category-section">
      <div className="section-heading">
        <p className="eyebrow">Shop by category</p>
        <h2>Navigate the collection faster.</h2>
      </div>
      <div className="category-grid">
        {categories.map((category) => (
          <Link key={category} to={`/shop?category=${category}`} className="category-card">
            <span>{category}</span>
            <strong>Browse edit</strong>
          </Link>
        ))}
      </div>
    </section>

    <section className="section-grid featured-products">
      <div className="section-heading">
        <p className="eyebrow">Featured products</p>
        <h2>Core pieces that define the brand.</h2>
      </div>
      <div className="feature-grid">
        {featuredDrops.map((item) => (
          <article key={item.title} className="feature-card">
            <div className="feature-visual" />
            <div>
              <div className="feature-row">
                <h3>{item.title}</h3>
                <strong>{formatRand(item.price)}</strong>
              </div>
              <p>{item.detail}</p>
            </div>
          </article>
        ))}
      </div>
    </section>

    <section className="story-band">
      <div>
        <p className="eyebrow">Brand story</p>
        <h2>Less noise. More meaning.</h2>
      </div>
      <p>
        CORLETT CO. blends minimal silhouettes, luxury quality, and bold restraint to create clothing that feels modern, wearable, and elevated.
      </p>
    </section>

    <section className="newsletter-section">
      <div>
        <p className="eyebrow">Newsletter</p>
        <h2>Get the next drop before it sells out.</h2>
      </div>
      <form className="newsletter-form">
        <input type="email" placeholder="Your email address" aria-label="Email address" />
        <button type="button" className="primary-btn">Subscribe</button>
      </form>
    </section>
  </main>
);

export default Home;
