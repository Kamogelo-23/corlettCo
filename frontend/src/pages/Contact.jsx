const Contact = () => (
  <main className="page page-simple">
    <section className="page-hero compact">
      <div>
        <p className="eyebrow">Contact</p>
        <h1>Talk to the CORLETT CO. team.</h1>
        <p className="hero-text">Reach us for orders, support, sizing help, wholesale, and collaborations. We respond quickly during business hours.</p>
      </div>
    </section>

    <section className="section-grid">
      <div className="section-heading">
        <p className="eyebrow">Direct contact</p>
        <h2>Fastest way to reach us.</h2>
      </div>

      <div className="feature-grid">
        <article className="feature-card">
          <div>
            <div className="feature-row">
              <h3>Phone / WhatsApp</h3>
              <strong>Primary</strong>
            </div>
            <p>
              <a href="tel:+27769064532">+27 76 906 4532</a>
            </p>
            <p>For urgent order support, call or message us directly.</p>
          </div>
        </article>

        <article className="feature-card">
          <div>
            <div className="feature-row">
              <h3>Email</h3>
              <strong>Support</strong>
            </div>
            <p>
              <a href="mailto:support@corlettco.com">support@corlettco.com</a>
            </p>
            <p>Best for order updates, returns, and account issues.</p>
          </div>
        </article>

        <article className="feature-card">
          <div>
            <div className="feature-row">
              <h3>Business hours</h3>
              <strong>CAT</strong>
            </div>
            <p>Mon - Fri: 08:30 - 17:30</p>
            <p>Sat: 09:00 - 14:00</p>
            <p>Sun & public holidays: Closed</p>
          </div>
        </article>
      </div>
    </section>

    <section className="story-band">
      <div>
        <p className="eyebrow">Need specific help?</p>
        <h2>Tell us exactly what you need.</h2>
      </div>
      <p>
        To speed things up, include your order number, item name, and size in your message. For wholesale and collaborations, share your brand or store details and your request.
      </p>
    </section>

    <section className="card-panel">
      <p className="eyebrow">Customer care</p>
      <h2>Simple support, honest communication.</h2>
      <p>
        We are committed to respectful service and transparent updates. If there is a delay, stock issue, or return concern, we will communicate clearly and offer practical next steps.
      </p>
    </section>
  </main>
);

export default Contact;
