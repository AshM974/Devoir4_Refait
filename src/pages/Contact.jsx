import "../styles/contact.css";

export default function Contact() {
  return (
    <main className="contact">
      <section className="contact-hero">
        <div className="contact-hero__overlay">
          <div className="contact-container">
            <h1 className="contact-hero__title">Contact</h1>
            <p className="contact-hero__subtitle">
              Une question ? Un projet ? Écrivez-moi.
            </p>
          </div>
        </div>
      </section>

      <section className="contact-section">
        <div className="contact-container">
          <h2 className="contact-title">Me contacter</h2>
          <div className="contact-title-line"></div>

          <div className="contact-grid">
            <div className="contact-info">
              <h3>Informations</h3>
              <p><strong>Adresse :</strong> Paris, France</p>
              <p><strong>Téléphone :</strong> 06 00 00 00 00</p>
              <p><strong>Email :</strong> john.doe@email.com</p>
            </div>

            <form className="contact-form">
              <div className="field">
                <label htmlFor="name">Nom</label>
                <input id="name" type="text" placeholder="Votre nom" />
              </div>

              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" type="email" placeholder="Votre email" />
              </div>

              <div className="field">
                <label htmlFor="subject">Sujet</label>
                <input id="subject" type="text" placeholder="Sujet" />
              </div>

              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea id="message" rows="6" placeholder="Votre message"></textarea>
              </div>

              <button className="contact-btn" type="button">
                Envoyer
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
