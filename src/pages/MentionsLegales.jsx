import "../styles/mentions-legales.css";

export default function MentionsLegales() {
  return (
    <main className="mentions">
      <section className="mentions-hero">
        <div className="mentions-hero__overlay">
          <div className="mentions-container">
            <h1 className="mentions-hero__title">Mentions légales</h1>
          </div>
        </div>
      </section>

      <section className="mentions-section">
        <div className="mentions-container mentions-card">
          <h2>Éditeur du site</h2>
          <p><strong>Nom :</strong> John Doe</p>
          <p><strong>Adresse :</strong> Paris, France</p>
          <p><strong>Email :</strong> john.doe@email.com</p>

          <h2>Hébergement</h2>
          <p><strong>Hébergeur :</strong> OVH</p>
          <p><strong>Adresse :</strong> 2 rue Kellermann, 59100 Roubaix</p>

          <h2>Propriété intellectuelle</h2>
          <p>
            L’ensemble des contenus présents sur ce site (textes, images,
            graphismes, logo) est protégé par le droit d’auteur.
          </p>

          <h2>Données personnelles</h2>
          <p>
            Aucune donnée personnelle n’est collectée sans votre consentement.
          </p>
        </div>
      </section>
    </main>
  );
}
