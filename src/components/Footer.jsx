import React from "react";
import { FiPhone, FiMail, FiInstagram, FiFacebook, FiTwitter, FiYoutube, FiLinkedin
} from "react-icons/fi";
import { FaPinterestP, FaWhatsapp } from "react-icons/fa";
import "./Footer.css";

const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Products", href: "#products" },
  { name: "EPC Projects", href: "#ecp" },
  { name: "Services", href: "#services" },
  { name: "Blog", href: "#blog" },
  { name: "Contact Us", href: "#contact" }
];

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* NAV LINKS */}
        <nav className="footer-nav">
          {NAV_LINKS.map((link, index) => (
            <a key={index} href={link.href}>{link.name}</a>
          ))}
        </nav>

        {/* CONTACT INFO */}
        <div className="footer-contact">
          <p><FiPhone className="footer-icon" /> +91 9146140044</p>
          <p><FiMail className="footer-icon" /> padmatechindustries@gmail.com</p>
          <p>
            <FaWhatsapp className="footer-icon" />
            <a
              href="https://wa.me/919146140044"
              target="_blank"
              rel="noreferrer"
            >
              Chat on WhatsApp
            </a>
          </p>
        </div>

        {/* SOCIAL MEDIA */}
        <div className="footer-social">
          <a href="https://www.linkedin.com" target="_blank" rel="noreferrer"><FiLinkedin /></a>
          <a href="https://www.instagram.com" target="_blank" rel="noreferrer"><FiInstagram /></a>
          <a href="https://www.facebook.com" target="_blank" rel="noreferrer"><FiFacebook /></a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer"><FiTwitter /></a>
          <a href="https://www.youtube.com" target="_blank" rel="noreferrer"><FiYoutube /></a>
          <a href="https://www.pinterest.com" target="_blank" rel="noreferrer"><FaPinterestP /></a>
        </div>

      </div>

      {/* COPYRIGHT */}
      <div className="footer-bottom">
        <p>© 2026 Padmatech Industries Pvt. Ltd. | All Rights Reserved</p>
      </div>
    </footer>
  );
};

export default Footer;
