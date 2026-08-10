import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const NavLink = ({ children, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <a
      href="#"
      onClick={onClick}
      style={{
        color: isHovered ? "#0d6efd" : "#212529",
        fontWeight: 500,
        textDecoration: "none",
        padding: "0.5rem 1rem",
        display: "inline-block",
        transition: "color 0.3s",
        cursor: "pointer",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
    </a>
  );
};

const Header = ({ footerRef }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAdminButton, setShowAdminButton] = useState(true); // ✅ NEW STATE

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    setIsLoggedIn(loggedIn);
  }, []);

  const scrollToSection = (ref) => {
    ref?.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleLoginClick = () => {
    navigate("/login");
  };

  const handleSignupClick = () => {
    navigate("/signup");
  };

  const handleLogoutClick = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("username");
    setIsLoggedIn(false);
    navigate("/login");
  };

  const handleLogoClick = () => {
    navigate("/home");
  };

  const handleAdminLoginClick = () => {
    setShowAdminButton(false);
    navigate("/admin-login");
  };

  // const handleAdminDashboardClick = () => {
  //   setShowAdminButton(false); // ✅ hide button after click
  //   navigate("/admin-dashboard");
  // };

  return (
    <nav className="navbar navbar-expand-lg sticky-top navbar-light bg-white shadow transition">
      <div className="container">
        <div
          className="navbar-brand d-flex align-items-center"
          style={{ cursor: "pointer" }}
          onClick={handleLogoClick}
        >
          <div
            className="d-flex align-items-center justify-content-center bg-primary rounded-circle"
            style={{ width: "40px", height: "40px" }}
          >
            <span className="text-white fw-bold fs-5">EU</span>
          </div>
          <span className="ms-2 fw-bold fs-5 text-primary">
            Excellence University
          </span>
        </div>

        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-controls="navbarNav"
          aria-expanded={isMobileMenuOpen ? "true" : "false"}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className={`collapse navbar-collapse ${
            isMobileMenuOpen ? "show" : ""
          }`}
          id="navbarNav"
        >
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 me-lg-3">
            <li onClick={handleLogoClick} className="nav-item">
              <NavLink>Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink onClick={() => scrollToSection(footerRef)}>
                About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink>Academics</NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(footerRef);
                }}
              >
                Contact
              </NavLink>
            </li>
          </ul>

          {/* ✅ Top-right area */}
          <div className="d-none d-lg-flex align-items-center gap-2">
            {/* ✅ Admin button always visible until clicked */}
            {showAdminButton && (
              <button
                onClick={handleAdminLoginClick}
                className="btn btn-outline-secondary me-2"
                title="Admin Dashboard"
              >
                🛠️ Admin
              </button>
            )}

            {!isLoggedIn ? (
              <>
                <button
                  onClick={handleLoginClick}
                  className="btn btn-outline-primary me-2"
                >
                  Log In
                </button>
                <button onClick={handleSignupClick} className="btn btn-primary">
                  Sign Up
                </button>
              </>
            ) : (
              <button onClick={handleLogoutClick} className="btn btn-danger">
                Logout
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
