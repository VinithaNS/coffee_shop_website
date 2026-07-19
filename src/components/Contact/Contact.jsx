import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

import "./Contact.css";

function Contact() {
  return (
    <section className="contact">
      <div className="contact-title">
        <span>CONTACT US</span>

        <h2>Get In Touch</h2>
      </div>

      <div className="contact-container">
        {/* Left Side */}

        <div className="contact-info">
          <div className="info-card">
            <FaMapMarkerAlt className="icon" />

            <div>
              <h3>Address</h3>
              <p>123 Coffee Street, Chennai, Tamil Nadu</p>
            </div>
          </div>

          <div className="info-card">
            <FaPhoneAlt className="icon" />

            <div>
              <h3>Phone</h3>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="info-card">
            <FaEnvelope className="icon" />

            <div>
              <h3>Email</h3>
              <p>coffeehouse@gmail.com</p>
            </div>
          </div>
        </div>

        {/* Right Side */}

        <form className="contact-form">
          <input type="text" placeholder="Full Name" />

          <input type="email" placeholder="Email Address" />

          <input type="text" placeholder="Subject" />

          <textarea rows="6" placeholder="Your Message"></textarea>

          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
