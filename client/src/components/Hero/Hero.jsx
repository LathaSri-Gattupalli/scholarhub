import { Link } from "react-router-dom";
import { FaSearch, FaGraduationCap } from "react-icons/fa";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">

      <div className="container hero-container">

        {/* Left Side */}

        <div className="hero-content">

          <span className="hero-tag">
            🎓 Discover Scholarships Worldwide
          </span>

          <h1>
            Find Your Perfect Scholarship &
            <span> Achieve Your Dream Education</span>
          </h1>
          <p>Explore thousands of government, private,
            university and international scholarships
            tailored to your profile.
          </p>

          {/* Search */}

          <div className="hero-search">

            <FaSearch />

            <input
              type="text"
              placeholder="Search resources..."
            />

          </div>

          {/* Buttons */}

          <div className="hero-buttons">

            <Link
              to="/scholarships"
              className="btn"
            >
              Explore Scholarships
            </Link>

            <Link
              to="/register"
              className="outline-btn"
            >
              Get Started
            </Link>

          </div>

          {/* Popular Tags */}

          <div className="hero-tags">

            <span>Engineering</span>

            <span>Medical</span>

            <span>MBA</span>

            <span>Arts</span>

            <span>Abroad</span>

          </div>

        </div>

        {/* Right Side */}

        <div className="hero-image">

          <div className="circle"></div>

          <FaGraduationCap className="hero-icon"/>

        </div>

      </div>

    </section>
  );
};

export default Hero;