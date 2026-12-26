import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import ScholarshipCard from "../ScholarshipCard/ScholarshipCard";

import {
  getScholarships,
} from "../../services/scholarshipService";

import "./FeaturedScholarships.css";


const FeaturedScholarships = () => {

  const [scholarships, setScholarships] =
    useState([]);


  useEffect(() => {

    const fetchScholarships =
      async () => {

        try {

          const data =
            await getScholarships({
              limit: 3,
            });

          setScholarships(
            data.scholarships || []
          );

        } catch (error) {

          console.error(
            "Error fetching scholarships:",
            error
          );

        }

      };


    fetchScholarships();

  }, []);


  return (

    <section className="featured-scholarships">

      <div className="container">

        {/* Section Header */}

        <div className="section-header">

          <div>

            <h2>
              Featured Scholarships
            </h2>

            <p>
              Explore the latest scholarships from universites, governments and provate organizatios.
            </p>

          </div>


          <Link
            to="/scholarships"
            className="btn"
          >
            View All
          </Link>

        </div>


        {/* Scholarship Cards */}

        <div className="featured-grid">

          {scholarships.length > 0 ? (

            scholarships.map(
              (scholarship) => (

                <ScholarshipCard
                  key={scholarship._id}
                  scholarship={scholarship}
                />

              )
            )

          ) : (

            <p className="no-scholarships">
              No featured scholarships available.
            </p>

          )}

        </div>

      </div>

    </section>

  );
};


export default FeaturedScholarships;