import { useState} from "react";
import Modal from "./Modal";

import banner from "../images/banner.jpg"; 


export default function Banner() {
    const [open, setOpen] = useState(false);
    return (
        <section>
        <img src={banner} alt="Bannière" />
        
        <button type="button" onClick={() => setOpen(true)}>
            Profil GitHub
            </button>

        <Modal 
            isOpen={open} 
            onClose={() => setOpen(false)}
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
 