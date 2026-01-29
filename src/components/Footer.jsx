import { Link } from "react-router-dom";
import "../styles/footer.css";

export default function Footer() {
  return (
    <footer>
      <div className="footer-container-grid">
        <div>
          <h3 className="footer-titre">John Doe</h3>
          <p className="footer-text">Développeur web</p>
        </div>

        <div>
          <h3 className="footer-titre">Liens</h3>
          <ul className="footer-liste">
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/portfolio">Portfolio</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/mentions-legales">Mentions légales</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="footer-titre">Réseaux</h3>
          <ul className="footer-liste">
            <li><a href="https://github.com" target="_blank" rel="noreferrer">
              GitHub
              </a>
            </li>
            <li><a href="https://linkedin.com" target="_blank" rel="noreferrer">
              LinkedIn
              </a>
            </li>
            <li><a href="https://twitter.com" target="_blank" rel="noreferrer">
              Twitter
            </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-footer-bottom">
        <p>© John Doe. Tous droits réservés.</p>
      </div>
    </footer>
  );
}
