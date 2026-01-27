import { useState } from "react";
import Modal from "../compenents/Modal";

export default function Home() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <section id='hero'>
        <h1>John Doe</h1>
        <p>Développeur Web</p>

        <button onClick={() => setOpen(true)}>
          Profil GitHub
        </button>

        <Modal
          isOpen={open}
          onClose={() => setOpen(false)}
          title="Profil GitHub"
        >
          <p>Retrouve  :</p>
          <a href="https://github.com" target="_blank" rel="noreferrer">
            Voir GitHub
          </a>
        </Modal>

      </section>

      <section id='about'>
        <h1>À propos</h1>
        <p>Présentation personnelle</p>
      </section>

      <section id='skills'>
        <h2>Compétences</h2>
        <p>Barre de compétences</p>
      </section>    

      <section id='services'>
        <h2>Services</h2>
        <p>Cartes des services</p>
      </section>

      <section id='portfolio'>
        <h2>Portfolio</h2>
        <p>Projets réalisés</p>
      </section>

      <section id='contact'>
        <h2>Contact</h2>
        <p>Formulaire de contact</p>
      </section>
      
    </div>

  );
}
