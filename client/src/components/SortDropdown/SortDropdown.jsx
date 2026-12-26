import "./SortDropdown.css";

const SortDropdown = ({ sort, setSort }) => {
  return (
    <div className="sort-container">

      <label>Sort By</label>

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="">Newest</option>

        <option value="deadline">
          Deadline
        </option>

        <option value="amount">
          Scholarship Amount
        </option>

      </select>

    </div>
  );
};

export default SortDropdown;