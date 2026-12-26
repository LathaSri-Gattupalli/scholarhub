import {
  FaSearch,
  FaHeart,
  FaRobot,
  FaChartLine,
  FaBell,
  FaGlobe,
} from "react-icons/fa";

import "./WhyChoose.css";


const features = [
  {
    icon: <FaSearch />,
    title: "Smart Search",
    text: "Find scholarships using advanced filters such as country, degree, course, amount and deadlines.",
  },
  {
    icon: <FaHeart />,
    title: "Bookmark",
    text: "Save your favourite scholarships and access them anytime from your dashboard.",
  },
  {
    icon: <FaRobot />,
    title: "AI Recommendations",
    text: "Receive personalized scholarship recommendations based on your academic profile.",
  },
  {
    icon: <FaChartLine />,
    title: "Progress Tracker",
    text: "Track every stage of your scholarship applications in one place.",
  },
  {
    icon: <FaBell />,
    title: "Deadline Alerts",
    text: "Never miss an application deadline with reminder notifications.",
  },
  {
    icon: <FaGlobe />,
    title: "Global Scholarships",
    text: "Browse scholarships from governments, universities and private organizations worldwide.",
  },
];


const WhyChoose = () => {

  return (

    <section className="why">

      <div className="container">

        <div className="why-heading">

          <h2>
            Why Choose ScholarHub?
          </h2>

          <p>
            Everything you need to discover, save and manage scholarships
            from one modern platform.
          </p>

        </div>


        <div className="feature-grid">

          {features.map((feature, index) => (

            <div
              className="feature-card"
              key={index}
            >

              <div className="feature-icon">

                {feature.icon}

              </div>

              <h3>
                {feature.title}
              </h3>

              <p>
                {feature.text}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>

  );

};


export default WhyChoose;