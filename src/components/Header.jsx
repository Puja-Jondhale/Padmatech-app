import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

const Header = () => {

  const handleContactClick = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="header">
      <nav className="navbar">

        {/* LOGO */}
        <div className="navbar-left">
          <img
            src="/Icons/Padmatech.png"
            alt="Padmatech Logo"
            className="logo-img"
          />
        </div>

        {/* MENU */}
        <ul className="menu">
          <li>
            <Link to="/">Home</Link>
          </li>

          {/* ABOUT US DROPDOWN */}
          <li className="dropdown">
            <Link to="/about">About Us</Link>

            <ul className="dropdown-menu">
              <li>
                <Link to="/about">About</Link>
              </li>

              <li>
                <Link to="/about#certification">
                  Our Certification & Awards
                </Link>
              </li>

              {/* FACILITIES SUB MENU */}
              <li className="dropdown-submenu">
                <span>Facilities ▸</span>
                <ul className="dropdown-menu">
                  <li><Link to="/about#unit1">Unit I</Link></li>
                  <li><Link to="/about#unit2">Unit II</Link></li>
                  <li><Link to="/about#unit3">Unit III</Link></li>
                </ul>
              </li>

              {/* MEET OUR TEAM SUB MENU */}
              <li className="dropdown-submenu">
                <span>Meet Our Team ▸</span>
                <ul className="dropdown-menu">
                  <li><Link to="/about#varsha">Varsha Nawale</Link></li>
                  <li><Link to="/about#kishor">Kishor Nawale</Link></li>
                  <li><Link to="/about#somnath">Somnath Nawale</Link></li>
                </ul>
              </li>
            </ul>
          </li>

          <li><a href="#products">Products</a></li>
          <li><a href="#ecp">ECP Projects</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#inquiry">Inquiry Form</a></li>
          <li><a href="#blog">Blog</a></li>
          <li><a href="#career">Career</a></li>

          <li>
            <button className="contact-button" onClick={handleContactClick}>
              Contact Us
            </button>
          </li>
        </ul>

      </nav>
    </header>
  );
};

export default Header;
