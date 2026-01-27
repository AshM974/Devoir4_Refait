import { Link } from "react-router-dom";


export default function Header() {
  return (
    <header>
      <div>
        <span>John Doe</span>

        <nav>
          <Link to="/">Accueil</Link>
          <Link to="/services">Services</Link>
          <Link to="/portfolio">Portfolio</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/mentions-legales">Mentions légales</Link>
        </nav>
      </div>
    </header>
  );
}
