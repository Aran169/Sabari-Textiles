import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <div>
     <footer className="site-footer">
  <div className="footer-container">
    <div className="footer-column">
        <img src="logo.png" alt="Sabari Textiles Logo" className="footer-logo" />
      <h3>Sabari Textiles</h3>
      <p>
        From Loom To Living
      </p>
    </div>
    <div className="footer-column">
      <h3>Quick Links</h3>
      <ul>
        <li><a href="/about">About Us</a></li>
        <li><a href="/products">Products</a></li>
        <li><a href="/facilities">Facilities</a></li>
        <li><a href="/gallery">Gallery</a></li>
        <li><a href="/contact">Contact Us</a></li>
      </ul>
    </div>
    <div className="footer-column">
      <h3>Contact</h3>
      <p>
        Email:{" "}
        <a href="mailto:info@sabaritextiles.com">info@sabaritextiles.com</a>
      </p>
      <p>Address: Karur, Tamil Nadu, India</p>
    </div>
    <div className="footer-column">
      <h3>Follow Us</h3>
      <div className="social-icons">
        <a href="www.facebook.com" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
          <i className="fab fa-facebook-f"></i>
        </a>
        <a href="www.instagram.com" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
          <i className="fab fa-instagram"></i>
        </a>
        <a href="www.linkedin.com" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
          <i className="fab fa-linkedin-in"></i>
        </a>
      </div>
    </div>
  </div>
  <div className="footer-bottom">
    <button
      className="back-to-top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      ↑ Back to Top
    </button>
    <p>&copy; {new Date().getFullYear()} Sabari Textiles. All rights reserved.</p>
  </div>
</footer>

    </div>
  );
}

export default Footer;
