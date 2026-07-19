import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope
} from "react-icons/fa";

import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Logo */}

        <div className="footer-box">
          <h2 className="footer-logo">
            Coffee<span>House</span>
          </h2>

          <p>
            We serve premium coffee made from the finest beans. Enjoy every sip
            with our warm atmosphere and friendly service.
          </p>

          <div className="social-icons">
            <a href="#">
              <FaFacebookF />
            </a>

            <a href="#">
              <FaInstagram />
            </a>

            <a href="#">
              <FaTwitter />
            </a>

            <a href="#">
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Quick Links */}

        <div className="footer-box">
          <h3>Quick Links</h3>

          <ul>
            <li>
              <a href="#">Home</a>
            </li>

            <li>
              <a href="#">About</a>
            </li>

            <li>
              <a href="#">Menu</a>
            </li>

            <li>
              <a href="#">Gallery</a>
            </li>

            <li>
              <a href="#">Contact</a>
            </li>
          </ul>
        </div>

        {/* Menu */}

        <div className="footer-box">
          <h3>Our Menu</h3>

          <ul>
            <li>Espresso</li>

            <li>Cappuccino</li>

            <li>Latte</li>

            <li>Mocha</li>

            <li>Cold Coffee</li>
          </ul>
        </div>

        {/* Contact */}

        <div className="footer-box">
          <h3>Contact</h3>

          <p>
            <FaMapMarkerAlt /> Chennai, Tamil Nadu
          </p>

          <p>
            <FaPhoneAlt /> +91 98765 43210
          </p>

          <p>
            <FaEnvelope /> coffeehouse@gmail.com
          </p>
        </div>
      </div>

      <hr />

      <div className="footer-bottom">
        <p>© 2026 CoffeeHouse. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
