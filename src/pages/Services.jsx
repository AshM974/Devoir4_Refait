import "../styles/services.css";

export default function Services() {
  return (
    <main className="services">
      <section className="services-hero">
        <div className="services-hero__overlay">
          <div className="services-container">
            <h1 className="services-hero__title">Mon offre de services</h1>
            <p className="services-hero__subtitle">
              Voici les prestations sur lesquelles je peux vous accompagner.
            </p>
          </div>
        </div>
      </section>

      <section className="services-section">
        <div className="services-container">
          <h2 className="services-title">Services</h2>
          <div className="services-title-line"></div>

          <div className="services-grid">
            <article className="service-card">
              <h3 className="service-card__title">UX Design</h3>
              <p className="service-card__text">
                Conception d’interfaces claires et efficaces.
              </p>
            </article>

            <article className="service-card">
              <h3 className="service-card__title">Développement Web</h3>
              <p className="service-card__text">
                Création de sites modernes et performants.
              </p>
            </article>

            <article className="service-card">
              <h3 className="service-card__title">Référencement</h3>
              <p className="service-card__text">
                Optimisation SEO pour améliorer la visibilité.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
