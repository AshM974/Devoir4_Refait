import { useState } from "react";
import "../styles/mentions-legales.css";

export default function MentionsLegales() {
  const [openTab, setOpenTab] = useState("hebergeur"); // comme sur l'image 1 (Hébergeur ouvert)

  const toggle = (key) => {
    setOpenTab((prev) => (prev === key ? "" : key));
  };

  return (
    <main className="mentions">
      {/* HERO (comme Contact : titre centré + ligne) */}
      <section className="mentions-hero">
        <div className="mentions-container mentions-hero__content">
          <h1 className="mentions-hero__title">Mentions légales</h1>
          <div className="mentions-hero__line" />
        </div>
      </section>

      {/* ACCORDION */}
      <section className="mentions-section">
        <div className="mentions-container">
          <div className="mentions-card">
            {/* Éditeur du site */}
            <div className={`mentions-item ${openTab === "editeur" ? "is-open" : ""}`}>
              <button
                type="button"
                className="mentions-trigger"
                onClick={() => toggle("editeur")}
                aria-expanded={openTab === "editeur"}
              >
                <span>Editeur du site</span>
                <i className={`bi ${openTab === "editeur" ? "bi-chevron-up" : "bi-chevron-down"}`} />
              </button>

              <div className="mentions-panel" hidden={openTab !== "editeur"}>
                <div className="mentions-panel__inner">
                  <h3 className="mentions-panel__title">John Doe</h3>

                  <p className="mentions-row">
                    <i className="bi bi-house-door" />
                    <span>40 rue Laure Diebold</span>
                  </p>

                  <p className="mentions-row">
                    <i className="bi bi-geo-alt" />
                    <span>69009 Lyon, France</span>
                  </p>

                  <p className="mentions-row">
                    <i className="bi bi-telephone" />
                    <span>10 20 30 40 50</span>
                  </p>

                  <p className="mentions-row">
                    <i className="bi bi-envelope" />
                    <span>john.doe@gmail.com</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Hébergeur */}
            <div className={`mentions-item ${openTab === "hebergeur" ? "is-open" : ""}`}>
              <button
                type="button"
                className="mentions-trigger"
                onClick={() => toggle("hebergeur")}
                aria-expanded={openTab === "hebergeur"}
              >
                <span>Hébergeur</span>
                <i className={`bi ${openTab === "hebergeur" ? "bi-chevron-up" : "bi-chevron-down"}`} />
              </button>

              <div className="mentions-panel" hidden={openTab !== "hebergeur"}>
                <div className="mentions-panel__inner">
                  <h3 className="mentions-panel__title">alwaysdata</h3>

                  <p className="mentions-text">
                    91 Rue du Faubourg Saint-Honoré, 75008 Paris
                  </p>

                  <p className="mentions-row">
                    <i className="bi bi-globe" />
                    <a className="mentions-link" href="https://www.alwaysdata.com" target="_blank" rel="noreferrer">
                      www.alwaysdata.com
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Crédits */}
            <div className={`mentions-item ${openTab === "credits" ? "is-open" : ""}`}>
              <button
                type="button"
                className="mentions-trigger"
                onClick={() => toggle("credits")}
                aria-expanded={openTab === "credits"}
              >
                <span>Crédits</span>
                <i className={`bi ${openTab === "credits" ? "bi-chevron-up" : "bi-chevron-down"}`} />
              </button>

              <div className="mentions-panel" hidden={openTab !== "credits"}>
                <div className="mentions-panel__inner">
                  <h3 className="mentions-panel__title">Crédits</h3>

                  <p className="mentions-text">
                    Ce site a été réalisé par John Doe, étudiant au{" "}
                    <a className="mentions-link" href="https://www.centre-europeen-formation.fr" onClick={(e) => e.preventDefault()}>
                      Centre Européen de formation
                    </a>
                    .
                  </p>

                  <p className="mentions-text">
                    <em>
                      Les images utilisées sur ce site sont libres de droits et ont été obtenues sur le site{" "}
                      <a className="mentions-link" href="https://pixabay.com" onClick={(e) => e.preventDefault()}>
                        Pixabay
                      </a>
                    </em>
                  </p>

                  <p className="mentions-text">
                    <em>
                      La favicon de ce site a été fournie par{" "}
                      <a className="mentions-link" href="https://www.flaticon.com" onClick={(e) => e.preventDefault()}>
                        John doe Icons erstellt von Freepik - Flaticon
                      </a>
                    </em>
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
}
