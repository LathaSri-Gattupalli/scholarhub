import {
  FaFilter,
  FaGlobeAsia,
  FaBook,
  FaGraduationCap,
  FaMoneyBillWave,
  FaRedo,
} from "react-icons/fa";

import "./FilterSidebar.css";

const FilterSidebar = ({
  filters,
  setFilters,
  resetFilters,
}) => {

  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <aside className="filter-sidebar">

      {/* Header */}

      <div className="filter-header">

        <div className="filter-title">

          <FaFilter />

          <h2>Filters</h2>

        </div>

        <button
          type="button"
          className="filter-reset-top"
          onClick={resetFilters}
        >
          Clear
        </button>

      </div>


      {/* Country */}

      <div className="filter-group">

        <label htmlFor="country">
          <FaGlobeAsia />
          Country
        </label>

        <input
          id="country"
          type="text"
          name="country"
          placeholder="e.g. India"
          value={filters.country}
          onChange={handleChange}
        />

      </div>


      {/* Course */}

      <div className="filter-group">

        <label htmlFor="course">
          <FaBook />
          Course
        </label>

        <input
          id="course"
          type="text"
          name="course"
          placeholder="e.g. Computer Science"
          value={filters.course}
          onChange={handleChange}
        />

      </div>


      {/* Degree */}

      <div className="filter-group">

        <label htmlFor="degreeLevel">
          <FaGraduationCap />
          Degree Level
        </label>

        <select
          id="degreeLevel"
          name="degreeLevel"
          value={filters.degreeLevel}
          onChange={handleChange}
        >

          <option value="">
            All Degree Levels
          </option>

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


      {/* Amount */}

      <div className="filter-group">

        <label>
          <FaMoneyBillWave />
          Scholarship Amount
        </label>


        <div className="amount-inputs">

          <input
            type="number"
            name="minAmount"
            placeholder="Min"
            value={filters.minAmount}
            onChange={handleChange}
            min="0"
          />

          <span>—</span>

          <input
            type="number"
            name="maxAmount"
            placeholder="Max"
            value={filters.maxAmount}
            onChange={handleChange}
            min="0"
          />

        </div>

      </div>


      {/* Reset */}

      <button
        type="button"
        className="reset-btn filter-reset-btn"
        onClick={resetFilters}
      >

        <FaRedo />

        Reset Filters

      </button>

    </aside>
  );
};

export default FilterSidebar;