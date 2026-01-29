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
              <i className="bi bi-brush"></i>
              <h3 className="service-card__title">UX Design</h3>
              <p className="service-card__text">
                L'UX Design est une discipline qui consiste à concevoir des produits (sites web, applications mobiles, logiciels, objets connectés, etc..) 
                en plaçant l'utilisateur au centre des préoccupations. 
                L'objectif est de rendre l'expérience utilisateur la plus  fluide et agréable possible.
              </p>
            </article>

            <article className="service-card">
              <i className="bi bi-code-slash"></i>
              <h3 className="service-card__title">Développement Web</h3>
              <p className="service-card__text">
                Le développement de sites web consiste à créer des sites internets en utilisant des languages de programmation 
                (HTML, CSS, Javascript, PHP, etc..) et des frameworks(Bootstrap, React, Angular,etc..).
              </p>
            </article>

            <article className="service-card">
              <i className="bi bi-search"></i>
              <h3 className="service-card__title">Référencement</h3>
              <p className="service-card__text">
                Le référencement naturel (SEO) est une technique qui consiste à optimiser un site web pour le faire remonter
                dans les résultats des recherche de moteurs de recherche (Google, Bing, Yahoo, etc.). L'objectif est d'attirer
                un maximum de visiteurs qualifiés sur le site.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
