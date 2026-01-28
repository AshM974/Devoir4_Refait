import { useState} from "react";
import Modal from "./Modal";

import "../styles/banner.css";


export default function Banner() {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <section className="banner">
            <div className="banner-container">
                <h1>Bienvenue sur mon portfolio</h1>
                <p>Découvrez mes projets et compétences en développement web.</p>
                <button type="button" onClick={() => setIsOpen(true)}>
                Profil GitHub
                </button>
            </div>

        <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Mon profil GitHub">
        <div className="github-modal">
            {/* Colonne gauche = image (placeholder) */}
            <div className="github-modal__left">
            <div className="github-modal__avatar">
                {/* TODO: mettre l'image ici (img) */}
                {/* <img src={...} alt="Avatar" /> */}
            </div>
            </div>

            {/* Colonne droite = infos */}
            <div className="github-modal__right">
             {/* Ligne "John Doe" */}
            <div className="github-modal__row">
                <span className="github-modal__icon">
                {/* TODO: icône user */}
                </span>

                <a 
                  className="github-modal__link" 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noreferrer"
                >
                  John Doe
                </a>
            </div>

            {/* Ligne localisation */}
            <div className="github-modal__row">
                <span className="github-modal__icon">
                {/* TODO: icône location */}
                </span>
                <span className="github-modal__text"></span>
            </div>

            {/* Bio */}
            <div className="github-modal__row github-modal__row--block">
                <span className="github-modal__icon">
                {/* TODO: icône doc */}
                </span>
                <p className="github-modal__text">
                As we all know, John Doe&apos;s identity is unknown. I just wanted to contribute
                without being known.
                </p>
            </div>

            {/* Repositories */}
            <div className="github-modal__row">
                <span className="github-modal__icon">
                {/* TODO: icône repo */}
                </span>
                <span className="github-modal__text">
                Repositories : <strong>1</strong>
                </span>
            </div>

            {/* Followers */}
            <div className="github-modal__row">
                <span className="github-modal__icon">
                {/* TODO: icône followers */}
                </span>
                <span className="github-modal__text">
                Followers : <strong>16</strong>
                </span>
            </div>

            {/* Following */}
            <div className="github-modal__row">
                <span className="github-modal__icon">
                {/* TODO: icône following */}
                </span>
                <span className="github-modal__text">
                Following : <strong>0</strong>
                </span>
            </div>

            <div className="github-modal__footer">
                <button type="button" className="github-modal__btn" onClick={() => setIsOpen(false)}>
                Fermer
                </button>
            </div>
            </div>
        </div>
        </Modal>
    </section>
    );
}