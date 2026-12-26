import { useEffect, useState } from "react";

import SearchBar from "../../components/SearchBar/SearchBar";
import ScholarshipCard from "../../components/ScholarshipCard/ScholarshipCard";
import FilterSidebar from "../../components/FilterSidebar/FilterSidebar";
import Pagination from "../../components/Pagination/Pagination";
import SortDropdown from "../../components/SortDropdown/SortDropdown";

import { getScholarships } from "../../services/scholarshipService";

import "./Scholarships.css";

const Scholarships = () => {
  const [scholarships, setScholarships] = useState([]);

  const [search, setSearch] = useState("");

  const [filters, setFilters] = useState({
    country: "",
    course: "",
    degreeLevel: "",
    minAmount: "",
    maxAmount: "",
  });

  const [sort, setSort] = useState("");

  const [page, setPage] = useState(1);

  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(false);

  // ==========================================
  // FETCH SCHOLARSHIPS
  // ==========================================

  useEffect(() => {
    const fetchScholarships = async () => {
      try {
        setLoading(true);

        const data = await getScholarships({
          search,
          page,
          limit: 9,
          sort,

          country: filters.country,
          course: filters.course,
          degreeLevel: filters.degreeLevel,

          minAmount: filters.minAmount,
          maxAmount: filters.maxAmount,
        });

        setScholarships(data.scholarships || []);

        setTotalPages(data.totalPages || 1);
      } catch (error) {
        console.error(
          "Failed to fetch scholarships:",
          error
        );

        setScholarships([]);
      } finally {
        setLoading(false);
      }
    };

    fetchScholarships();
  }, [search, filters, sort, page]);

  // ==========================================
  // RESET FILTERS
  // ==========================================

  const resetFilters = () => {
    setFilters({
      country: "",
      course: "",
      degreeLevel: "",
      minAmount: "",
      maxAmount: "",
    });

    setPage(1);
  };

  // ==========================================
  // CHANGE FILTER
  // ==========================================

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    setPage(1);
  };

  // ==========================================
  // SEARCH CHANGE
  // ==========================================

  const handleSearchChange = (value) => {
    setSearch(value);
    setPage(1);
  };

  // ==========================================
  // SORT CHANGE
  // ==========================================

  const handleSortChange = (value) => {
    setSort(value);
    setPage(1);
  };

  return (
    <section className="scholarships-page">

      <div className="container">

        {/* =====================================
            PAGE HEADER
        ===================================== */}

        <div className="page-header">

          <h1>
            Explore Scholarships
          </h1>

          <p>
            Discover scholarships from governments,
            universities and trusted organizations.
          </p>

        </div>


        {/* =====================================
            SEARCH
        ===================================== */}

        <SearchBar
          search={search}
          setSearch={handleSearchChange}
        />


        {/* =====================================
            MAIN CONTENT
        ===================================== */}

        <div className="scholarships-content">

          {/* ===================================
              FILTER SIDEBAR
          =================================== */}

          <aside className="filters-column">

            <FilterSidebar
              filters={filters}
              setFilters={handleFilterChange}
              resetFilters={resetFilters}
            />

          </aside>


          {/* ===================================
              RESULTS
          =================================== */}

          <main className="scholarship-results">

            {/* RESULTS HEADER */}

            <div className="results-header">

              <div>

                <h2>
                  Scholarships
                </h2>

                <p>
                  {loading
                    ? "Finding scholarships..."
                    : `${scholarships.length} scholarships found`}
                </p>

              </div>

              <SortDropdown
                sort={sort}
                setSort={handleSortChange}
              />

            </div>


            {/* =================================
                LOADING
            ================================= */}

            {loading && (

              <div className="scholarship-message">
                Loading scholarships...
              </div>

            )}


            {/* =================================
                NO RESULTS
            ================================= */}

            {!loading &&
              scholarships.length === 0 && (

                <div className="scholarship-message">

                  <h3>
                    No scholarships found
                  </h3>

                  <p>
                    Try changing your search or filters.
                  </p>

                  <button
                    onClick={resetFilters}
                    className="reset-btn"
                  >
                    Clear Filters
                  </button>

                </div>

              )}


            {/* =================================
                SCHOLARSHIP GRID
            ================================= */}

            {!loading &&
              scholarships.length > 0 && (

                <div className="scholarships-grid">

                  {scholarships.map(
                    (scholarship) => (

                      <ScholarshipCard
                        key={scholarship._id}
                        scholarship={scholarship}
                      />

                    )
                  )}

                </div>

              )}


            {/* =================================
                PAGINATION
            ================================= */}

            {!loading &&
              scholarships.length > 0 && (

                <Pagination
                  page={page}
                  setPage={setPage}
                  totalPages={totalPages}
                />

              )}

          </main>

        </div>

      </div>

    </section>
  );
};

export default Scholarships;