import React from "react";
import '../css/Header.css'

const Header = () => {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="logo">MyWebsite</div>
        <nav className="nav-links">
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/services">Services</a>
          <a href="/contact">Contact</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
