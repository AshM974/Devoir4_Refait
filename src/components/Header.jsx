import { useState } from "react";
import { NavLink } from "react-router-dom";
import '../styles/header.css';

export default function Header() {
const [open, setOpen] = useState(false);

  return (
    <header>
      <div className="header-container">
        <div className="header-logo">John Doe</div>

        <button className="burger" type="button" aria-label="Ouvrir le menu" onClick={() => setOpen(!open)}>
          ☰
        </button>

        <nav className={`nav ${open ? "nav--open" : ""}`}>
          <NavLink to="/" onClick={() => setOpen(false)}>Accueil</NavLink>
          <NavLink to="/services" onClick={() => setOpen(false)}>Services</NavLink>
          <NavLink to="/portfolio" onClick={() => setOpen(false)}>Portfolio</NavLink>
          <NavLink to="/contact" onClick={() => setOpen(false)}>Contact</NavLink>
          <NavLink to="/mentions-legales" onClick={() => setOpen(false)}>Mentions légales</NavLink>
        </nav>

      </div>
    </header>
  );
}
