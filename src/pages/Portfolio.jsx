import "../styles/portfolio.css";
import { useState } from "react";
import Modal from "../components/Modal";

import coder from "../images/portfolio/coder.jpg";
import freshFood from "../images/portfolio/fresh-food.jpg";
import restaurant from "../images/portfolio/restaurant-japonais.jpg";
import bienEtre from "../images/portfolio/espace-bien-etre.jpg";
import seo from "../images/portfolio/seo.jpg";
import screens from "../images/portfolio/screens.jpg";

export default function Portfolio() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(null);

  const projects = [
    { title: "Coder", img: coder, desc: "Projet web – intégration / UI" },
    { title: "Fresh Food", img: freshFood, desc: "Site vitrine – food" },
    { title: "Restaurant Japonais", img: restaurant, desc: "Landing page – restaurant" },
    { title: "Espace Bien-être", img: bienEtre, desc: "Site vitrine – bien-être" },
    { title: "SEO", img: seo, desc: "Optimisation / référencement" },
    { title: "Screens", img: screens, desc: "Maquettes / UI screens" },
  ];

  function openProject(p) {
    setCurrent(p);
    setOpen(true);
  }

  return (
    
    <main className="portfolio">
      <section className="portfolio-hero">
        <div className="portfolio-hero__overlay">
          <div className="portfolio-container">
            <h1 className="portfolio-hero__title">Portfolio</h1>
            <p className="portfolio-hero__subtitle">
              Retrouvez ici quelques-uns de mes projets.
            </p>
          </div>
        </div>
      </section>

      <section className="portfolio-section">
        <div className="portfolio-container">
          <h2 className="portfolio-title">Mes projets</h2>
          <div className="portfolio-title-line"></div>

          <div className="portfolio-grid">
            {projects.map((p) => (
              <article
                key={p.title}
                className="project-card"
                role="button"
                tabIndex={0}
                onClick={() => openProject(p)}
                onKeyDown={(e) => e.key === "Enter" && openProject(p)}
              >
                <img className="project-card__img" src={p.img} alt={p.title} />
                <div className="project-card__body">
                  <h3 className="project-card__title">{p.title}</h3>
                  <p className="project-card__text">{p.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title={current?.title || "Projet"}
      >
        {current && (
          <>
            <img
              src={current.img}
              alt={current.title}
              style={{ width: "100%", borderRadius: "6px" }}
            />
            <p style={{ marginTop: "12px" }}>{current.desc}</p>
          </>
        )}
      </Modal>
    </main>



  
  );
}
