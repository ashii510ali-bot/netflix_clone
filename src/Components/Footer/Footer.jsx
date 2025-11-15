import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-content">
        <div className="footer-links">
          <a href="#">Audio and Subtitles</a>
          <a href="#">Help Center</a>
          <a href="#">Gift Cards</a>
          <a href="#">Media Center</a>
          <a href="#">Investor Relations</a>
          <a href="#">Jobs</a>
          <a href="#">Terms of Use</a>
          <a href="#">Privacy</a>
          <a href="#">Legal Notices</a>
          <a href="#">Corporate Information</a>
          <a href="#">Contact Us</a>
        </div>

        <div className="footer-lang">
          <i className="fa-solid fa-globe"></i>
          <select name="language" id="language">
            <option value="en">English</option>
            <option value="ur">Urdu</option>
            <option value="hi">Hindi</option>
          </select>
        </div>

        <div className="footer-social">
          <i className="fa-brands fa-facebook"></i>
          <i className="fa-brands fa-instagram"></i>
          <i className="fa-brands fa-twitter"></i>
          <i className="fa-brands fa-youtube"></i>
        </div>

        <p className="footer-text"> 2025 Netflix Clone by Ayesha Ali. All rights reserved.</p>
      </div>
    </div>
  );
};

export default Footer;
