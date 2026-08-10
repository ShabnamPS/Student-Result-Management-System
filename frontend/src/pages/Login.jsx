import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import api from "../services/api";

const Login = ({ onLogin }) => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // ✅ Send login request to backend
      const response = await api.post("/api/Auth/login", {
        username,
        password,
      });

      console.log("Response Data:", response.data);

      // ✅ Check if login success
      if (response.data.success) {
        // Save data in localStorage
        localStorage.setItem("username", response.data.username);
        localStorage.setItem("isLoggedIn", "true");

        // Navigate to student dashboard
        navigate("/student", { state: response.data });
      } else {
        setError("Login failed. Please check your credentials.");
      }
    } catch (err) {
      console.error("Login error:", err);
      setError(
        "Login failed. " +
          (err.response?.data?.message || "Please check your credentials.")
      );
    }
  };

  return (
    <div className="row justify-content-center">
      <Header />
      <div className="col-md-6 mt-5 mb-5">
        <div className="card">
          <div className="card-header bg-primary text-white">
            <h3 className="mb-0">Student Result Management System</h3>
          </div>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              {error && <div className="alert alert-danger">{error}</div>}

              <div className="mb-3">
                <label htmlFor="username" className="form-label">
                  Username / Email
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <input
                  type="password"
                  className="form-control"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <div className="d-flex align-items-center">
                <button type="submit" className="btn btn-primary me-2">
                  Login
                </button>
                <span>
                  Don't have an account?{" "}
                  <span
                    style={{
                      color: "#0d6efd",
                      cursor: "pointer",
                      textDecoration: "underline",
                    }}
                    onClick={() => navigate("/signup")}
                  >
                    Sign Up
                  </span>
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Login;
