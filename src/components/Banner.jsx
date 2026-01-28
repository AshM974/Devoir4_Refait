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

        <Modal 
            isOpen={isOpen} 
            onClose={() => setIsOpen(false)}
            title="Mon profil GitHub"
        >
            <p>Vous pouvez consulter mon profil GitHub en cliquant sur le lien ci-dessous :</p>
            <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
            >
                 GitHub
            </a>
        </Modal>
    </section>
    );
}
 