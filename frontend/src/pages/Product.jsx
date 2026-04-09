import { formatRand } from '../lib/money';

const Product = () => (
  <main className="page page-product">
    <section className="product-layout">
      <div className="product-gallery">
        <div className="product-hero-image" />
        <div className="product-thumbs">
          <span />
          <span />
          <span />
        </div>
      </div>

      <div className="product-details">
        <p className="eyebrow">Signature piece</p>
        <h1>Product Name</h1>
        <p className="hero-text">
          Clean tailoring, premium fabric weight, and a silhouette designed to sit sharp in any rotation.
        </p>
        <div className="product-meta">
          <strong>{formatRand(89)}</strong>
          <span>In stock</span>
        </div>
        <div className="product-actions">
          <button className="primary-btn" type="button">Add to Cart</button>
          <button className="secondary-btn" type="button">Add to Wishlist</button>
        </div>
        <div className="detail-card">
          <h2>Details</h2>
          <p>Premium cotton blend, relaxed fit, structured drape, and versatile styling for daily wear.</p>
        </div>
      </div>
    </section>
  </main>
);

export default Product;
