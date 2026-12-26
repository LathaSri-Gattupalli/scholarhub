import { useState, useEffect } from "react";

import {
  FaUserCircle,
  FaEnvelope,
  FaUniversity,
  FaBook,
  FaMapMarkerAlt,
  FaGlobe,
  FaGraduationCap,
  FaSave,
  FaEdit,
} from "react-icons/fa";

import useAuth from "../hooks/useAuth";

import "../styles/profile.css";

const Profile = () => {
  const { user, updateUserProfile } = useAuth();

  const [editing, setEditing] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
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

  // ============================================
  // LOAD USER DATA
  // ============================================

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        country: user.country || "",
        state: user.state || "",
        university: user.university || "",
        course: user.course || "",
        degreeLevel: user.degreeLevel || "",
        cgpa: user.cgpa || "",
        category: user.category || "",
        annualIncome: user.annualIncome || "",
        gender: user.gender || "",
      });
    }
  }, [user]);

  // ============================================
  // HANDLE INPUT CHANGE
  // ============================================

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ============================================
  // SAVE PROFILE
  // ============================================

  const handleSave = async () => {
    try {
      const updatedData = {
        name: formData.name,
        country: formData.country,
        state: formData.state,
        university: formData.university,
        course: formData.course,
        degreeLevel: formData.degreeLevel,
        cgpa: formData.cgpa,
        category: formData.category,
        annualIncome: formData.annualIncome,
        gender: formData.gender,
      };

      await updateUserProfile(updatedData);

      setEditing(false);

      alert("Profile updated successfully.");

    } catch (error) {
      console.error("Profile update error:", error);

      alert(
        error.response?.data?.message ||
        "Failed to update profile."
      );
    }
  };

  // ============================================
  // LOADING
  // ============================================

  if (!user) {
    return (
      <div className="profile-loading">
        Please log in to view your profile.
      </div>
    );
  }

  // ============================================
  // ROLE DISPLAY
  // ============================================

  const displayRole =
    user.role === "admin"
      ? "Administrator"
      : "Student";

  return (
    <div className="profile-page">

      {/* =========================================
          PROFILE HEADER
      ========================================= */}

      <section className="profile-header">

        <div className="profile-avatar">
          <FaUserCircle />
        </div>

        <div className="profile-header-info">

          <h1>
            {user.name || "Student"}
          </h1>

          <p>
            {user.email}
          </p>

          {/* ROLE */}

          <span className="profile-role">
            {displayRole}
          </span>

        </div>

        <button
          className="profile-edit-button"
          onClick={() => setEditing(!editing)}
        >
          <FaEdit />

          {editing
            ? "Cancel"
            : "Edit Profile"}
        </button>

      </section>


      {/* =========================================
          PERSONAL INFORMATION
      ========================================= */}

      <section className="profile-card">

        <div className="profile-card-title">

          <FaUserCircle />

          <div>

            <h2>
              Personal Information
            </h2>

            <p>
              Your basic account information
            </p>

          </div>

        </div>


        <div className="profile-grid">

          {/* NAME */}

          <div className="profile-field">

            <label>
              Full Name
            </label>

            {editing ? (

              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
              />

            ) : (

              <div className="profile-value">
                {user.name || "Not provided"}
              </div>

            )}

          </div>


          {/* EMAIL */}

          <div className="profile-field">

            <label>
              Email Address
            </label>

            <div className="profile-value">

              <FaEnvelope />

              {user.email}

            </div>

          </div>


          {/* COUNTRY */}

          <div className="profile-field">

            <label>
              Country
            </label>

            {editing ? (

              <input
                name="country"
                value={formData.country}
                onChange={handleChange}
              />

            ) : (

              <div className="profile-value">

                <FaGlobe />

                {user.country || "Not provided"}

              </div>

            )}

          </div>


          {/* STATE */}

          <div className="profile-field">

            <label>
              State
            </label>

            {editing ? (

              <input
                name="state"
                value={formData.state}
                onChange={handleChange}
              />

            ) : (

              <div className="profile-value">

                <FaMapMarkerAlt />

                {user.state || "Not provided"}

              </div>

            )}

          </div>

        </div>

      </section>


      {/* =========================================
          EDUCATION
      ========================================= */}

      <section className="profile-card">

        <div className="profile-card-title">

          <FaGraduationCap />

          <div>

            <h2>
              Education
            </h2>

            <p>
              Your academic information
            </p>

          </div>

        </div>


        <div className="profile-grid">

          {/* UNIVERSITY */}

          <div className="profile-field">

            <label>
              University / Institution
            </label>

            {editing ? (

              <input
                name="university"
                value={formData.university}
                onChange={handleChange}
              />

            ) : (

              <div className="profile-value">

                <FaUniversity />

                {user.university || "Not provided"}

              </div>

            )}

          </div>


          {/* COURSE */}

          <div className="profile-field">

            <label>
              Course
            </label>

            {editing ? (

              <input
                name="course"
                value={formData.course}
                onChange={handleChange}
              />

            ) : (

              <div className="profile-value">

                <FaBook />

                {user.course || "Not provided"}

              </div>

            )}

          </div>


          {/* DEGREE */}

          <div className="profile-field">

            <label>
              Degree Level
            </label>

            {editing ? (

              <select
                name="degreeLevel"
                value={formData.degreeLevel}
                onChange={handleChange}
              >

                <option value="">
                  Select degree
                </option>

                <option value="B.Tech">
                  B.Tech
                </option>

                <option value="BBA">
                  BBA
                </option>

                <option value="MBA">
                  MBA
                </option>

                <option value="B.Sc">
                  B.Sc
                </option>

                <option value="M.Tech">
                  M.Tech
                </option>

                <option value="M.Sc">
                  M.Sc
                </option>

              </select>

            ) : (

              <div className="profile-value">

                {user.degreeLevel ||
                  "Not provided"}

              </div>

            )}

          </div>


          {/* CGPA */}

          <div className="profile-field">

            <label>
              CGPA
            </label>

            {editing ? (

              <input
                type="number"
                name="cgpa"
                value={formData.cgpa}
                onChange={handleChange}
                min="0"
                max="10"
                step="0.01"
              />

            ) : (

              <div className="profile-value">

                {user.cgpa || "Not provided"}

              </div>

            )}

          </div>


          {/* CATEGORY */}

          <div className="profile-field">

            <label>
              Category
            </label>

            {editing ? (

              <select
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

            ) : (

              <div className="profile-value">

                {user.category ||
                  "Not provided"}

              </div>

            )}

          </div>


          {/* INCOME */}

          <div className="profile-field">

            <label>
              Annual Family Income
            </label>

            {editing ? (

              <input
                type="number"
                name="annualIncome"
                value={formData.annualIncome}
                onChange={handleChange}
              />

            ) : (

              <div className="profile-value">

                {user.annualIncome
                  ? `₹${user.annualIncome}`
                  : "Not provided"}

              </div>

            )}

          </div>


          {/* GENDER */}

          <div className="profile-field">

            <label>
              Gender
            </label>

            {editing ? (

              <select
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

                <option value="Prefer not to say">
                  Prefer not to say
                </option>

              </select>

            ) : (

              <div className="profile-value">

                {user.gender ||
                  "Not provided"}

              </div>

            )}

          </div>

        </div>


        {/* SAVE BUTTON */}

        {editing && (

          <button
            className="profile-save-button"
            onClick={handleSave}
          >

            <FaSave />

            Save Changes

          </button>

        )}

      </section>

    </div>
  );
};

export default Profile;