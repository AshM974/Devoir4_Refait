import { useState } from "react";
import Modal from "./Modal";

import "../styles/logo.css";

import imgAnonym from "../images/modal_img.png";

export default function Logo() {
    const [isOpen, setIsOpen] = useState(false);
    return(
        <section className="logo">
            <div>
                <div className="logo-container">
                <h1>Bienvenue sur mon portfolio</h1>
                <h2>Découvrez mes projets et compétences en développement web.</h2>
                <button type="button" onClick={() => setIsOpen(true)}>
                Profil GitHub
                </button>
                </div>
            </div> 
            <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Mon profil GitHub">
            <div className="github-modal">
                {/* Colonne gauche  */}
                <div className="github-modal__left">
                <div className="github-modal__avatar">
                    {<img src={imgAnonym} alt="Avatar" />}
                </div>
                </div>
    
                {/* Colonne droite  */}
                <div className="github-modal__right">
                 {/* User */}
                <div className="github-modal__row">
                    <span className="github-modal__icon">
                    <i className="bi bi-person" />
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
    
                {/*  localisation */}
                <div className="github-modal__row">
                    <span className="github-modal__icon">
                    <i className="bi bi-geo-alt" />
                    </span>
                    <span className="github-modal__text"></span>
                </div>
    
                {/* Bio */}
                <div className="github-modal__row github-modal__row--block">
                    <span className="github-modal__icon">
                    <i className="bi bi-card-text" />
                    </span>
                    <p className="github-modal__text">
                    As we all know, John Doe&apos;s identity is unknown. I just wanted to contribute
                    without being known.
                    </p>
                </div>
    
                {/* Repositories */}
                <div className="github-modal__row">
                    <span className="github-modal__icon">
                    <i className="bi bi-box" />
                    </span>
                    <span className="github-modal__text">
                    Repositories : <strong>1</strong>
                    </span>
                </div>
    
                {/* Followers */}
                <div className="github-modal__row">
                    <span className="github-modal__icon">
                    <i className="bi bi-person-plus" />
                    </span>
                    <span className="github-modal__text">
                    Followers : <strong>16</strong>
                    </span>
                </div>
    
                {/* Following */}
                <div className="github-modal__row">
                    <span className="github-modal__icon">
                    <i className="bi bi-person-plus" />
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
        


    )
}