const About = () => (
  <main className="page page-simple">
    <section className="page-hero compact">
      <div>
        <p className="eyebrow">About us</p>
        <h1>Premium streetwear with ethical standards.</h1>
        <p className="hero-text">
          CORLETT CO. designs elevated essentials with clean silhouettes, transparent sourcing, and a commitment to fair production.
        </p>
      </div>
    </section>

    <section className="story-band">
      <div>
        <p className="eyebrow">Our promise</p>
        <h2>Style should never come at the cost of people or planet.</h2>
      </div>
      <p>
        We build collections in smaller, intentional runs to reduce waste, protect quality, and avoid overproduction. Every drop is designed to last beyond one season.
      </p>
    </section>

    <section className="section-grid">
      <div className="section-heading">
        <p className="eyebrow">Ethical focus</p>
        <h2>How CORLETT CO. works responsibly.</h2>
      </div>

      <div className="feature-grid">
        <article className="feature-card">
          <div>
            <div className="feature-row">
              <h3>Fair labour</h3>
              <strong>People first</strong>
            </div>
            <p>We work with partners that maintain safe workplaces, fair wages, and respectful conditions for all workers.</p>
          </div>
        </article>

        <article className="feature-card">
          <div>
            <div className="feature-row">
              <h3>Responsible materials</h3>
              <strong>Lower impact</strong>
            </div>
            <p>We prioritize durable fabrics and trims selected for longevity so your pieces stay in rotation for years.</p>
          </div>
        </article>

        <article className="feature-card">
          <div>
            <div className="feature-row">
              <h3>Small-batch production</h3>
              <strong>Less waste</strong>
            </div>
            <p>Limited production helps us avoid excess inventory and unnecessary landfill while keeping quality control high.</p>
          </div>
        </article>
      </div>
    </section>

    <section className="card-panel">
      <p className="eyebrow">Transparency</p>
      <h2>Questions about sourcing or production?</h2>
      <p>
        We welcome customer questions about materials, manufacturing, and product care. If you want clarity on how an item is made, our team will share what we can.
      </p>
    </section>
  </main>
);

export default About;
