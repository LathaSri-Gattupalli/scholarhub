import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa";
import "./CTASection.css";

const CTASection = () => {
  return (
    <section className="cta">

      <div className="container">

        <div className="cta-box">

          <div className="cta-content">

            <span className="cta-badge">
              🚀 Start Your Scholarship Journey
            </span>

            <h2>
              Ready to Find Your
              <span> Dream Scholarship?</span>
            </h2>

            <p>
              Join thousands of students using ScholarHub to discover
              government, private, university and international
              scholarships—all in one place.
            </p>

            <div className="cta-buttons">

              <Link
                to="/register"
                className="btn"
              >
                Get Started
              </Link>

              <Link
                to="/scholarships"
                className="cta-secondary"
              >
                Browse Scholarships
                <FaArrowRight />
              </Link>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default CTASection;