import { FaSearch, FaTimes } from "react-icons/fa";
import "./SearchBar.css";

const SearchBar = ({ search, setSearch }) => {
  const handleClear = () => {
    setSearch("");
  };

  return (
    <div className="search-bar">

      <FaSearch className="search-icon" />

      <input
        type="text"
        placeholder="Search scholarships by name or provider..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {search && (
        <button
          type="button"
          className="search-clear"
          onClick={handleClear}
          aria-label="Clear search"
        >
          <FaTimes />
        </button>
      )}

    </div>
  );
};

export default SearchBar;