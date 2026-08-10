import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

const Navbar = ({ role, onLogout }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout(); // clears auth state
    navigate("/login"); // redirect to login
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <Link className="navbar-brand" to="/">
        Student Result System
      </Link>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarNav">
        <ul className="navbar-nav ms-auto">
          {role === "Admin" && (
            <>
              <li className="nav-item">
                <NavLink className="nav-link" to="/admin">
                  Dashboard
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/students">
                  Students
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/results/add">
                  Add Result
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/results">
                  View Results
                </NavLink>
              </li>
            </>
          )}

          {role === "Student" && (
            <li className="nav-item">
              <NavLink className="nav-link" to="/student">
                My Dashboard
              </NavLink>
            </li>
          )}

          <li className="nav-item">
            <button
              onClick={handleLogout}
              className="btn btn-outline-light ms-3"
            >
              Logout
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
