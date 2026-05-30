import { useState } from "react";

import "../styles/navbar.css";
import "../styles/global.css";

import logo from "../assets/images/logo.png";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (

    <header className="nav">

      <div className="container nav-inner">

        <div className="logo">
          <img
            src={logo}
            alt="Logo"
            className="logo-img"
          />
        </div>

        <nav className="nav-links">
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Services</a>
          <a href="#">Blog</a>
          <a href="#">Contact</a>
        </nav>

        <a href="#" className="btn">
          Get Started
        </a>

        <button
          className="nav-toggle"
          aria-label="Menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

      </div>

      <div className={`nav-mobile ${menuOpen ? "active" : ""}`}>

        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Services</a>
        <a href="#">Blog</a>
        <a href="#">Contact</a>

        <a href="#" className="btn mobile-btn">
          Get Started
        </a>

      </div>

    </header>
  );
}

export default Navbar;