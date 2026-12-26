import { useState, useEffect, useRef } from "react";
import {
  Link,
  NavLink,
  useNavigate,
} from "react-router-dom";

import {
  FaGraduationCap,
  FaBell,
  FaUserCircle,
  FaBars,
  FaTimes,
  FaUser,
  FaSignOutAlt,
  FaTachometerAlt,
} from "react-icons/fa";

import useAuth from "../../hooks/useAuth";

import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sticky, setSticky] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const profileRef = useRef(null);

  const navigate = useNavigate();

  const {
    user,
    logout,
    loading,
  } = useAuth();

  // ==============================
  // SCROLL
  // ==============================

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 40);
    };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  // ==============================
  // CLOSE PROFILE OUTSIDE CLICK
  // ==============================

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setProfileOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  // ==============================
  // LOGOUT
  // ==============================

  const handleLogout = () => {
    logout();

    setProfileOpen(false);
    setMenuOpen(false);

    navigate("/");
  };

  return (
    <header
      className={
        sticky
          ? "navbar sticky"
          : "navbar"
      }
    >

      <div className="navbar-container">

        {/* =========================
            LOGO
        ========================= */}

        <Link
          to="/"
          className="logo"
          onClick={() =>
            setMenuOpen(false)
          }
        >
          <FaGraduationCap />

          <span>
            ScholarHub
          </span>
        </Link>


        {/* =========================
            NAVIGATION
        ========================= */}

        <nav
          className={
            menuOpen
              ? "nav active"
              : "nav"
          }
        >

          <NavLink
            to="/"
            onClick={() =>
              setMenuOpen(false)
            }
          >
            Home
          </NavLink>


          <NavLink
            to="/scholarships"
            onClick={() =>
              setMenuOpen(false)
            }
          >
            Scholarships
          </NavLink>


          {/* =================================
              LOGGED IN
          ================================= */}
          {!loading && user && user.role === "admin" && (
  <NavLink
    to="/admin/scholarships/new"
    onClick={() => setMenuOpen(false)}
  >
    Add Scholarship
  </NavLink>
)}
          {!loading && user && (
            <>

              <NavLink
                to="/dashboard"
                onClick={() =>
                  setMenuOpen(false)
                }
              >
                Dashboard
              </NavLink>


              {/* NOTIFICATIONS */}

              <NavLink
                to="/notifications"
                className="icon-link"
                title="Notifications"
                onClick={() =>
                  setMenuOpen(false)
                }
              >
                <FaBell />
              </NavLink>


              {/* PROFILE */}

              <div
                className="profile-wrapper"
                ref={profileRef}
              >

                <button
                  type="button"
                  className="profile-button"
                  onClick={() =>
                    setProfileOpen(
                      !profileOpen
                    )
                  }
                >

                  <FaUserCircle />

                  <span>
                    {user.name
                      ? user.name.split(" ")[0]
                      : "Profile"}
                  </span>

                </button>


                {/* DROPDOWN */}

                {profileOpen && (

                  <div className="profile-dropdown">

                    {/* USER INFORMATION */}

                    <div className="profile-dropdown-header">

                      <FaUserCircle />

                      <div>

                        <strong>
                          {user.name || "Student"}
                        </strong>

                        <span>
                          {user.email}
                        </span>

                      </div>

                    </div>


                    <div className="profile-divider" />


                    {/* PROFILE */}

                    <button
                      type="button"
                      className="dropdown-item"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate("/profile");
                      }}
                    >

                      <FaUser />

                      <span>
                        My Profile
                      </span>

                    </button>


                    {/* DASHBOARD */}

                    <button
                      type="button"
                      className="dropdown-item"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate("/dashboard");
                      }}
                    >

                      <FaTachometerAlt />

                      <span>
                        Dashboard
                      </span>

                    </button>


                    <div className="profile-divider" />


                    {/* LOGOUT */}

                    <button
                      type="button"
                      className="dropdown-item logout-item"
                      onClick={handleLogout}
                    >

                      <FaSignOutAlt />

                      <span>
                        Logout
                      </span>

                    </button>

                  </div>

                )}

              </div>

            </>
          )}


          {/* =================================
              LOGGED OUT
          ================================= */}

          {!loading && !user && (
            <>

              <NavLink
                to="/login"
                onClick={() =>
                  setMenuOpen(false)
                }
              >
                Sign In
              </NavLink>


              <NavLink
                to="/register?mode=register"
                className="register-btn"
                onClick={() =>
                  setMenuOpen(false)
                }
              >
                Register
              </NavLink>

            </>
          )}

        </nav>


        {/* MOBILE MENU */}

        <div
          className="menu-icon"
          onClick={() =>
            setMenuOpen(!menuOpen)
          }
        >

          {menuOpen
            ? <FaTimes />
            : <FaBars />}

        </div>

      </div>

    </header>
  );
};

export default Navbar;