import "../styles/contact.css";

export default function Contact() {
  return (
    <main className="contact">
      {/* HERO */}
      <section className="contact-hero">
        <div className="contact-hero__overlay">
          <div className="contact-container contact-hero__content">
            <h1 className="contact-hero__title">Contact</h1>
            <p className="contact-hero__subtitle">
              Pour me contacter en vue d&apos;un entretien d&apos;une future collaboration,
              merci de remplir le formulaire de contact.
            </p>
            <div className="contact-hero__line" />
          </div>
        </div>
      </section>

      {/* SECTION */}
      <section className="contact-section">
        <div className="contact-container">
          {/* Grande carte */}
          <div className="contact-card">
            <div className="contact-grid">
              {/* FORM */}
              <div className="contact-form">
                <h2 className="contact-title">Formulaire de contact</h2>
                <div className="contact-title-line"></div>

                <form>
                  <div className="field">
                    <input type="text" placeholder="Votre nom" />
                  </div>

                  <div className="field">
                    <input type="email" placeholder="Votre adresse email" />
                  </div>

                  <div className="field">
                    <input type="tel" placeholder="Votre numéro de téléphone" />
                  </div>

                  <div className="field">
                    <input type="text" placeholder="Sujet" />
                  </div>

                  <div className="field">
                    <textarea rows="10" placeholder="Votre message"></textarea>
                  </div>

                  <div className="contact-btn-wrap">
                    <button className="contact-btn" type="button">
                      Envoyer
                    </button>
                  </div>
                </form>
              </div>

              {/* INFO + MAP */}
              <div className="contact-info">
                <h2 className="contact-title">Mes coordonnées</h2>
                <div className="contact-title-line"></div>

                <div className="contact-coords">
                  <p className="contact-name">John Doe</p>

                  <p className="contact-row">
                    <i className="bi bi-geo-alt"></i>
                    <span>
                      40 rue Laure Diebold <br />
                      69009 Lyon, France
                    </span>
                  </p>

                  <p className="contact-row">
                    <i className="bi bi-telephone"></i>
                    <span>10 20 30 40 50</span>
                  </p>

                  <p className="contact-row">
                    <i className="bi bi-envelope"></i>
                    <span>john.doe@gmail.com</span>
                  </p>
                </div>

                <div className="contact-map">
                  <iframe
                    title="Carte - 40 rue Laure Diebold, 69009 Lyon"
                    src="https://www.google.com/maps?q=40%20Rue%20Laure%20Diebold%2069009%20Lyon&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
          {/* /Grande carte */}
        </div>
      </section>
    </main>
  );
}
