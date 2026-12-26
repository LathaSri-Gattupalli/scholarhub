import {
  FaGraduationCap,
  FaGlobeAsia,
  FaUniversity,
  FaUsers,
} from "react-icons/fa";

import "./Stats.css";

const stats = [
  {
    icon: <FaGraduationCap />,
    number: "1200+",
    title: "Scholarships",
  },
  {
    icon: <FaGlobeAsia />,
    number: "75+",
    title: "Countries",
  },
  {
    icon: <FaUniversity />,
    number: "300+",
    title: "Universities",
  },
  {
    icon: <FaUsers />,
    number: "15000+",
    title: "Students Helped",
  },
];

const Stats = () => {
  return (
    <section className="stats">

      <div className="container">

        <div className="stats-grid">

          {stats.map((item, index) => (

            <div
              className="stat-card"
              key={index}
            >

              <div className="stat-icon">
                {item.icon}
              </div>

              <h2>
                {item.number}
              </h2>

              <p>
                {item.title}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Stats;