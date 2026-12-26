import { Link } from "react-router-dom";
import {
  FaRegHeart,
  FaMapMarkerAlt,
  FaGraduationCap,
  FaLaptopCode,
  FaMoneyBillWave,
  FaCalendarAlt,
} from "react-icons/fa";

import "./ScholarshipCard.css";

const ScholarshipCard = ({ scholarship }) => {
  return (
    <div className="scholarship-card">

      {/* Bookmark */}

      <button className="bookmark-btn">

        <FaRegHeart />

      </button>

      {/* Provider */}

      <span className="provider-badge">
        {scholarship.provider}
      </span>

      {/* Title */}

      <h3 className="scholarship-title">
        {scholarship.title}
      </h3>

      {/* Description */}

      <p className="scholarship-description">
        {scholarship.description.length > 100
          ? scholarship.description.substring(0, 100) + "..."
          : scholarship.description}
      </p>

      {/* Details */}

      <div className="scholarship-info">

        <span>

          <FaMapMarkerAlt />

          {scholarship.country}

        </span>

        <span>

          <FaGraduationCap />

          {scholarship.degreeLevel}

        </span>

        <span>

          <FaLaptopCode />

          {scholarship.course}

        </span>

      </div>

      {/* Amount */}

      <div className="amount-box">

        <FaMoneyBillWave />

        ₹{Number(
          scholarship.scholarshipAmount
        ).toLocaleString("en-IN")}

      </div>

      {/* Deadline */}

      <div className="deadline">

        <FaCalendarAlt />

        Deadline:
        {" "}
        {new Date(
          scholarship.deadline
        ).toLocaleDateString()}

      </div>

      <Link
        to={`/scholarships/${scholarship._id}`}
        className="details-btn"
      >
        View Details →
      </Link>

    </div>
  );
};

export default ScholarshipCard;