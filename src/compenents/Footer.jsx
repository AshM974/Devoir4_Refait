import { Link } from "react-router-dom";


export default function Footer() {
  return (
    <footer>
      <div>
        <div>
          <h3>John Doe</h3>
          <p>Développeur web</p>
        </div>

        <div>
          <h3>Liens</h3>
          <ul>
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/portfolio">Portfolio</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/mentions-legales">Mentions légales</Link></li>
          </ul>
        </div>

        <div>
          <h3>Réseaux</h3>
          <ul>
            <a href="https://github.com" target="_blank" rel="noreferrer">
  GitHub
</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
  LinkedIn
</a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer">
  Twitter
</a>

          </ul>
        </div>
      </div>
      <p>© John Doe. Tous droits réservés.</p>
    </footer>
  );
}
