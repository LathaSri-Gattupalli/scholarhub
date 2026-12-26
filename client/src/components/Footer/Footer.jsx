import { Link } from "react-router-dom";

import {
  FaGraduationCap,
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt
} from "react-icons/fa";

import "./Footer.css";

const Footer = () => {
  return (

    <footer className="footer">

      <div className="container">

        <div className="footer-grid">

          {/* About */}

          <div>

            <div className="footer-logo">

              <FaGraduationCap />

              <span>ScholarHub</span>

            </div>

            <p className="footer-text">

              ScholarHub helps students discover
              government, private and international
              scholarships in one place.

            </p>

            <div className="social-icons">

              <a href="#">
                <FaGithub />
              </a>

              <a href="#">
                <FaLinkedin />
              </a>

              <a href="#">
                <FaInstagram />
              </a>

            </div>

          </div>

          {/* Quick Links */}

          <div>

            <h3>Quick Links</h3>

            <ul>

              <li>
                <Link to="/">Home</Link>
              </li>

              <li>
                <Link to="/scholarships">
                  Scholarships
                </Link>
              </li>

              <li>
                <Link to="/dashboard">
                  Dashboard
                </Link>
              </li>

              <li>
                <Link to="/login">
                  Login
                </Link>
              </li>

            </ul>

          </div>

          {/* Resources */}

          <div>

            <h3>Resources</h3>

            <ul>

              <li>
                <Link to="#">
                  FAQs
                </Link>
              </li>

              <li>
                <Link to="#">
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link to="#">
                  Terms & Conditions
                </Link>
              </li>

              <li>
                <Link to="#">
                  Contact Us
                </Link>
              </li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3>Contact</h3>

            <div className="contact-item">

              <FaEnvelope />

              scholarhub@gmail.com

            </div>

            <div className="contact-item">

              <FaPhone />

              +91 9876543210

            </div>

            <div className="contact-item">

              <FaMapMarkerAlt />

              Hyderabad, India

            </div>

          </div>

        </div>

        <div className="footer-bottom">

          © {new Date().getFullYear()} ScholarHub.
          All Rights Reserved.

        </div>

      </div>

    </footer>

  );
};

export default Footer;