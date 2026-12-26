import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaGraduationCap,
  FaEnvelope,
  FaLock,
} from "react-icons/fa";

import useAuth from "../hooks/useAuth";

import "../styles/auth.css";

const Register = () => {
  const navigate = useNavigate();

  const { register, login } = useAuth();

  // false = Register
  // true = Login
  const [isLogin, setIsLogin] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    country: "",
    state: "",
    university: "",
    course: "",
    degreeLevel: "",
    cgpa: "",
    category: "",
    annualIncome: "",
    gender: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const switchToLogin = () => {
    setIsLogin(true);

    // Keep email and password,
    // clear registration-only fields
    setFormData((previous) => ({
      ...previous,
      name: "",
      country: "",
      state: "",
      university: "",
      course: "",
      degreeLevel: "",
      cgpa: "",
      category: "",
      annualIncome: "",
      gender: "",
    }));
  };

  const switchToRegister = () => {
    setIsLogin(false);

    setFormData((previous) => ({
      ...previous,
      email: "",
      password: "",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // =========================
      // LOGIN
      // =========================

      if (isLogin) {
        await login({
          email: formData.email,
          password: formData.password,
        });

        navigate("/");

        return;
      }

      // =========================
      // REGISTER
      // =========================

      await register(formData);

      navigate("/");

    } catch (error) {
      console.error(error);

      const message =
        error?.response?.data?.message ||
        (isLogin
          ? "Invalid email or password."
          : "Registration failed. Please try again.");

      alert(message);
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-container">

        {/* =====================================================
            LEFT BRAND PANEL
        ===================================================== */}

        <section className="auth-brand-panel">

          {/* Logo */}

          <div className="auth-brand-logo">

            <div className="auth-brand-logo-icon">
              <FaGraduationCap />
            </div>

            <span>
              ScholarHub
            </span>

          </div>


          {/* Heading */}

          <h1>
            {isLogin
              ? "Welcome back to your scholarship journey."
              : "Start your scholarship journey."}
          </h1>


          {/* Description */}

          <p>
            {isLogin
              ? "Continue discovering scholarship opportunities that can help support your education."
              : "Create your free account and discover scholarship opportunities that match your education goals."}
          </p>


          {/* Benefits */}

          <div className="auth-benefits">

            <div className="auth-benefit">

              <span className="auth-benefit-icon">
                ✓
              </span>

              <span>
                Verified scholarship information
              </span>

            </div>


            <div className="auth-benefit">

              <span className="auth-benefit-icon">
                ✓
              </span>

              <span>
                Regularly updated opportunities
              </span>

            </div>


            <div className="auth-benefit">

              <span className="auth-benefit-icon">
                ✓
              </span>

              <span>
                Easy application access
              </span>

            </div>

          </div>

        </section>


        {/* =====================================================
            RIGHT FORM PANEL
        ===================================================== */}

        <section className="auth-form-panel">

          <div className="auth-form-wrapper">


            {/* =================================================
                LOGIN MODE
            ================================================= */}

            {isLogin ? (

              <>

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

                    <label htmlFor="login-email">
                      Email address
                    </label>

                    <div className="auth-input-wrapper">

                      <FaEnvelope
                        className="auth-input-icon"
                      />

                      <input
                        id="login-email"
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

                    <label htmlFor="login-password">
                      Password
                    </label>

                    <div className="auth-input-wrapper">

                      <FaLock
                        className="auth-input-icon"
                      />

                      <input
                        id="login-password"
                        type="password"
                        name="password"
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                      />

                    </div>

                  </div>


                  {/* LOGIN BUTTON */}

                  <button
                    type="submit"
                    className="auth-submit"
                  >
                    Sign In
                  </button>

                </form>


                {/* SWITCH TO REGISTER */}

                <div className="auth-switch">

                  <span>
                    Don't have an account?
                  </span>

                  <button
                    type="button"
                    className="auth-switch-button"
                    onClick={switchToRegister}
                  >
                    Create an account
                  </button>

                </div>

              </>

            ) : (

              /* =================================================
                 REGISTER MODE
              ================================================= */

              <>

                <div className="auth-form-header">

                  <h2>
                    Create your account
                  </h2>

                  <p>
                    Tell us a little about yourself
                    to get started.
                  </p>

                </div>


                <form
                  className="register-form"
                  onSubmit={handleSubmit}
                >


                  {/* ===========================================
                      PERSONAL INFORMATION
                  =========================================== */}

                  <div className="register-section">

                    <div className="register-section-title">
                      Personal Information
                    </div>


                    <div className="register-grid">

                      {/* NAME */}

                      <div className="register-field">

                        <label htmlFor="name">
                          Full Name
                        </label>

                        <input
                          id="name"
                          type="text"
                          name="name"
                          placeholder="Your full name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />

                      </div>


                      {/* EMAIL */}

                      <div className="register-field">

                        <label htmlFor="register-email">
                          Email Address
                        </label>

                        <input
                          id="register-email"
                          type="email"
                          name="email"
                          placeholder="you@example.com"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />

                      </div>


                      {/* PASSWORD */}

                      <div className="register-field">

                        <label htmlFor="register-password">
                          Password
                        </label>

                        <input
                          id="register-password"
                          type="password"
                          name="password"
                          placeholder="Create a password"
                          value={formData.password}
                          onChange={handleChange}
                          required
                        />

                      </div>


                      {/* GENDER */}

                      <div className="register-field">

                        <label htmlFor="gender">
                          Gender
                        </label>

                        <select
                          id="gender"
                          name="gender"
                          value={formData.gender}
                          onChange={handleChange}
                        >

                          <option value="">
                            Select gender
                          </option>

                          <option value="Male">
                            Male
                          </option>

                          <option value="Female">
                            Female
                          </option>

                          <option value="Other">
                            Other
                          </option>

                        </select>

                      </div>

                    </div>

                  </div>


                  {/* ===========================================
                      LOCATION
                  =========================================== */}

                  <div className="register-section">

                    <div className="register-section-title">
                      Location
                    </div>


                    <div className="register-grid">

                      {/* COUNTRY */}

                      <div className="register-field">

                        <label htmlFor="country">
                          Country
                        </label>

                        <input
                          id="country"
                          type="text"
                          name="country"
                          placeholder="India"
                          value={formData.country}
                          onChange={handleChange}
                        />

                      </div>


                      {/* STATE */}

                      <div className="register-field">

                        <label htmlFor="state">
                          State
                        </label>

                        <input
                          id="state"
                          type="text"
                          name="state"
                          placeholder="Your state"
                          value={formData.state}
                          onChange={handleChange}
                        />

                      </div>

                    </div>

                  </div>


                  {/* ===========================================
                      ACADEMIC INFORMATION
                  =========================================== */}

                  <div className="register-section">

                    <div className="register-section-title">
                      Academic Information
                    </div>


                    <div className="register-grid">

                      {/* UNIVERSITY */}

                      <div className="register-field full-width">

                        <label htmlFor="university">
                          University / Institution
                        </label>

                        <input
                          id="university"
                          type="text"
                          name="university"
                          placeholder="Enter your university"
                          value={formData.university}
                          onChange={handleChange}
                        />

                      </div>


                      {/* COURSE */}

                      <div className="register-field">

                        <label htmlFor="course">
                          Course
                        </label>

                        <input
                          id="course"
                          type="text"
                          name="course"
                          placeholder="B.Tech"
                          value={formData.course}
                          onChange={handleChange}
                        />

                      </div>


                      {/* DEGREE LEVEL */}

                      <div className="register-field">

                        <label htmlFor="degreeLevel">
                          Degree Level
                        </label>

                        <select
                          id="degreeLevel"
                          name="degreeLevel"
                          value={formData.degreeLevel}
                          onChange={handleChange}
                        >

                          <option value="">
                            Select degree
                          </option>

                          <option value="Undergraduate">
                            Undergraduate
                          </option>

                          <option value="Postgraduate">
                            Postgraduate
                          </option>

                          <option value="PhD">
                            PhD
                          </option>

                        </select>

                      </div>


                      {/* CGPA */}

                      <div className="register-field">

                        <label htmlFor="cgpa">
                          CGPA
                        </label>

                        <input
                          id="cgpa"
                          type="number"
                          step="0.01"
                          min="0"
                          max="10"
                          name="cgpa"
                          placeholder="8.5"
                          value={formData.cgpa}
                          onChange={handleChange}
                        />

                      </div>


                      {/* CATEGORY */}

                      <div className="register-field">

                        <label htmlFor="category">
                          Category
                        </label>

                        <select
                          id="category"
                          name="category"
                          value={formData.category}
                          onChange={handleChange}
                        >

                          <option value="">
                            Select category
                          </option>

                          <option value="General">
                            General
                          </option>

                          <option value="OBC">
                            OBC
                          </option>

                          <option value="SC">
                            SC
                          </option>

                          <option value="ST">
                            ST
                          </option>

                          <option value="EWS">
                            EWS
                          </option>

                        </select>

                      </div>


                      {/* ANNUAL INCOME */}

                      <div className="register-field full-width">

                        <label htmlFor="annualIncome">
                          Annual Family Income
                        </label>

                        <input
                          id="annualIncome"
                          type="number"
                          name="annualIncome"
                          placeholder="Enter annual family income"
                          value={formData.annualIncome}
                          onChange={handleChange}
                        />

                      </div>

                    </div>

                  </div>


                  {/* INFORMATION NOTE */}

                  <p className="register-note">
                    Your information helps us provide
                    relevant scholarship opportunities.
                  </p>


                  {/* REGISTER BUTTON */}

                  <button
                    type="submit"
                    className="register-submit"
                  >
                    Create Account
                  </button>

                </form>


                {/* SWITCH TO LOGIN */}

                <div className="auth-switch">

                  <span>
                    Already have an account?
                  </span>

                  <button
                    type="button"
                    className="auth-switch-button"
                    onClick={switchToLogin}
                  >
                    Sign in
                  </button>

                </div>

              </>

            )}

          </div>

        </section>

      </div>

    </div>
  );
};

export default Register;