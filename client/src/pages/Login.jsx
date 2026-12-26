import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FaGraduationCap,
  FaEnvelope,
  FaLock,
} from "react-icons/fa";

import useAuth from "../hooks/useAuth";

import "../styles/auth.css";

const Login = () => {
  const navigate = useNavigate();

  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await login(formData);

      navigate("/");
    } catch (error) {
      console.error(error);

      alert("Invalid email or password.");
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-container">

        {/* LEFT SIDE */}

        <section className="auth-brand-panel">

          <div className="auth-brand-logo">

            <div className="auth-brand-logo-icon">
              <FaGraduationCap />
            </div>

            ScholarHub

          </div>

          <h1>
            Find opportunities
            that fund your future.
          </h1>

          <p>
            Discover scholarships from
            trusted organizations and
            take the next step toward
            your education.
          </p>

          <div className="auth-benefits">

            <div className="auth-benefit">

              <span className="auth-benefit-icon">
                ✓
              </span>

              Verified scholarship information

            </div>


            <div className="auth-benefit">

              <span className="auth-benefit-icon">
                ✓
              </span>

              Updated opportunities

            </div>


            <div className="auth-benefit">

              <span className="auth-benefit-icon">
                ✓
              </span>

              Easy application access

            </div>

          </div>

        </section>


        {/* RIGHT SIDE */}

        <section className="auth-form-panel">

          <div className="auth-form-wrapper">

            <div className="auth-form-header">

              <h2>
                Welcome back
              </h2>

              <p>
                Sign in to continue to ScholarHub.
              </p>

            </div>


            <form
              className="auth-form"
              onSubmit={handleSubmit}
            >

              {/* EMAIL */}

              <div className="auth-field">

                <label htmlFor="email">
                  Email address
                </label>

                <div className="auth-input-wrapper">

                  <FaEnvelope
                    className="auth-input-icon"
                  />

                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />

                </div>

              </div>


              {/* PASSWORD */}

              <div className="auth-field">

                <label htmlFor="password">
                  Password
                </label>

                <div className="auth-input-wrapper">

                  <FaLock
                    className="auth-input-icon"
                  />

                  <input
                    id="password"
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />

                </div>

              </div>


              {/* SUBMIT */}

              <button
                type="submit"
                className="auth-submit"
              >
                Sign In
              </button>

            </form>


            {/* REGISTER LINK */}

            <div className="auth-switch">

              Don't have an account?

              <Link to="/register">
                Create an account
              </Link>

            </div>

          </div>

        </section>

      </div>

    </div>
  );
};

export default Login;