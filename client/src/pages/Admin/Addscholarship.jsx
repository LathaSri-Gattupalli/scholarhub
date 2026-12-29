import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createScholarship } from "../../services/scholarshipService";
import useAuth from "../../hooks/useAuth";
import "./Addscholarship.css";

const AddScholarship = () => {
  const { user, token } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    provider: "",
    description: "",
    country: "",
    course: "",
    degreeLevel: "Undergraduate",

    minCGPA: "",
    eligibilityCountries: "",
    eligibilityCourses: "",
    additionalRequirements: "",

    scholarshipAmount: "",
    deadline: "",
    applicationLink: "",

    source: "Admin",
    sourceType: "Government",
    sourceUrl: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // --------------------------------
  // Handle input
  // --------------------------------

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // --------------------------------
  // Submit
  // --------------------------------

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!user || user.role !== "admin") {
      setError("Only administrators can add scholarships.");
      return;
    }

    try {
      setLoading(true);

      const scholarshipData = {
        title: formData.title,
        provider: formData.provider,
        description: formData.description,
        country: formData.country,
        course: formData.course,
        degreeLevel: formData.degreeLevel,

        eligibility: {
          minCGPA: Number(formData.minCGPA) || 0,

          countries: formData.eligibilityCountries
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean),

          courses: formData.eligibilityCourses
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean),

          degreeLevels: [formData.degreeLevel],

          additionalRequirements:
            formData.additionalRequirements,
        },

        scholarshipAmount: Number(
          formData.scholarshipAmount
        ),

        deadline: formData.deadline,

        applicationLink:
          formData.applicationLink,

        source: formData.source,

        sourceType: formData.sourceType,

        sourceUrl: formData.sourceUrl,
      };

      await createScholarship(
        scholarshipData,
        token
      );

      alert("Scholarship added successfully!");

      navigate("/admin/scholarships");

    } catch (error) {
      console.error(error);

      setError(
        error.response?.data?.message ||
          "Failed to add scholarship."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="add-scholarship-page">

      <div className="container">

        <div className="add-scholarship-header">

          <h1>Add Scholarship</h1>

          <p>
            Add a new scholarship to ScholarHub.
          </p>

        </div>

        {error && (
          <div className="form-error">
            {error}
          </div>
        )}

        <form
          className="scholarship-form"
          onSubmit={handleSubmit}
        >

          {/* =========================
              BASIC INFORMATION
          ========================= */}

          <div className="form-section">

            <h2>Basic Information</h2>

            <div className="form-grid">

              <div className="form-field full-width">

                <label>
                  Scholarship Title *
                </label>

                <input
                  type="text"
                  name="title"
                  placeholder="Example: ABC Foundation Scholarship"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="form-field">

                <label>
                  Provider *
                </label>

                <input
                  type="text"
                  name="provider"
                  placeholder="Example: ABC Foundation"
                  value={formData.provider}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="form-field">

                <label>
                  Country *
                </label>

                <input
                  type="text"
                  name="country"
                  placeholder="Example: India"
                  value={formData.country}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="form-field full-width">

                <label>
                  Description *
                </label>

                <textarea
                  name="description"
                  placeholder="Describe the scholarship..."
                  value={formData.description}
                  onChange={handleChange}
                  rows="5"
                  required
                />

              </div>

            </div>

          </div>

          {/* =========================
              ACADEMIC INFORMATION
          ========================= */}

          <div className="form-section">

            <h2>Academic Information</h2>

            <div className="form-grid">

              <div className="form-field">

                <label>
                  Course *
                </label>

                <input
                  type="text"
                  name="course"
                  placeholder="Example: Computer Science"
                  value={formData.course}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="form-field">

                <label>
                  Degree Level *
                </label>

                <select
                  name="degreeLevel"
                  value={formData.degreeLevel}
                  onChange={handleChange}
                >

                  <option value="Undergraduate">
                    Undergraduate
                  </option>

                  <option value="Postgraduate">
                    Postgraduate
                  </option>

                  <option value="Masters">
                    Masters
                  </option>

                  <option value="PhD">
                    PhD
                  </option>

                </select>

              </div>

              <div className="form-field">

                <label>
                  Minimum CGPA
                </label>

                <input
                  type="number"
                  name="minCGPA"
                  min="0"
                  max="10"
                  step="0.01"
                  placeholder="Example: 7.5"
                  value={formData.minCGPA}
                  onChange={handleChange}
                />

              </div>

              <div className="form-field">

                <label>
                  Eligible Countries
                </label>

                <input
                  type="text"
                  name="eligibilityCountries"
                  placeholder="India, Nepal, Bangladesh"
                  value={formData.eligibilityCountries}
                  onChange={handleChange}
                />

                <small>
                  Separate multiple countries with commas.
                </small>

              </div>

              <div className="form-field full-width">

                <label>
                  Eligible Courses
                </label>

                <input
                  type="text"
                  name="eligibilityCourses"
                  placeholder="Computer Science, Engineering, MBA"
                  value={formData.eligibilityCourses}
                  onChange={handleChange}
                />

              </div>

              <div className="form-field full-width">

                <label>
                  Additional Requirements
                </label>

                <textarea
                  name="additionalRequirements"
                  placeholder="Example: Family income should be below ₹5 lakh..."
                  value={formData.additionalRequirements}
                  onChange={handleChange}
                  rows="4"
                />

              </div>

            </div>

          </div>

          {/* =========================
              SCHOLARSHIP DETAILS
          ========================= */}

          <div className="form-section">

            <h2>Scholarship Details</h2>

            <div className="form-grid">

              <div className="form-field">

                <label>
                  Scholarship Amount (₹) *
                </label>

                <input
                  type="number"
                  name="scholarshipAmount"
                  placeholder="Example: 100000"
                  value={formData.scholarshipAmount}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="form-field">

                <label>
                  Application Deadline *
                </label>

                <input
                  type="date"
                  name="deadline"
                  value={formData.deadline}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="form-field full-width">

                <label>
                  Application Link *
                </label>

                <input
                  type="url"
                  name="applicationLink"
                  placeholder="https://example.com/apply"
                  value={formData.applicationLink}
                  onChange={handleChange}
                  required
                />

              </div>

            </div>

          </div>

          {/* =========================
              SOURCE
          ========================= */}

          <div className="form-section">

            <h2>Scholarship Source</h2>

            <div className="form-grid">

              <div className="form-field">

                <label>
                  Source
                </label>

                <input
                  type="text"
                  name="source"
                  value={formData.source}
                  onChange={handleChange}
                />

              </div>

              <div className="form-field">

                <label>
                  Source Type
                </label>

                <select
                  name="sourceType"
                  value={formData.sourceType}
                  onChange={handleChange}
                >

                  <option value="Government">
                    Government
                  </option>

                  <option value="Private">
                    Private
                  </option>

                  <option value="University">
                    University
                  </option>

                </select>

              </div>

              <div className="form-field full-width">

                <label>
                  Source URL
                </label>

                <input
                  type="url"
                  name="sourceUrl"
                  placeholder="https://official-source.com"
                  value={formData.sourceUrl}
                  onChange={handleChange}
                />

              </div>

            </div>

          </div>

          {/* =========================
              BUTTONS
          ========================= */}

          <div className="form-actions">

            <button
              type="button"
              className="cancel-btn"
              onClick={() =>
                navigate("/admin/scholarships")
              }
            >
              Cancel
            </button>

            <button
              type="submit"
              className="submit-btn"
              disabled={loading}
            >
              {loading
                ? "Adding Scholarship..."
                : "Add Scholarship"}
            </button>

          </div>

        </form>

      </div>

    </section>
  );
};

export default AddScholarship;