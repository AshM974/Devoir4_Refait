import { NavLink } from "react-router-dom";
import '../styles/header.css';

export default function Header() {
  return (
    <header>
      <div className="header-container">
        <NavLink to="/" className="header-logo">
          John Doe
        </NavLink>

        <nav className="header-nav">
          <NavLink to="/" className="header-link">Accueil</NavLink>
          <NavLink to="/services" className="header-link">Services</NavLink>
          <NavLink to="/portfolio" className="header-link">Portfolio</NavLink>
          <NavLink to="/contact" className="header-link">Contact</NavLink>
          <NavLink to="/mentions-legales" className="header-link">Mentions légales</NavLink>
        </nav>
      </div>
    </header>
  );
}
