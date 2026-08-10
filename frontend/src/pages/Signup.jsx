import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Lock,
  Calendar,
  BookOpen,
  MapPin,
  Home,
  Eye,
  EyeOff,
  Phone,
} from "lucide-react";
import Header from "./Header";
import Footer from "./Footer";
import api from "../services/api";

const Signup = ({ onStudentDashboard }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
    dateOfBirth: "",
    program: "",
    gender: "",
    address: "",
    pincode: "",
    mobileNumber: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Function to generate unique Enrollment Number
  const generateEnrollmentNumber = () => {
    const randomNumber = Math.floor(1000000000 + Math.random() * 9000000000);
    return randomNumber.toString();
  };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const validateForm = () => {
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords don't match");
      return false;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long");
      return false;
    }

    // Validate pincode (exactly 6 characters)
    if (formData.pincode.length !== 6 || !/^\d{6}$/.test(formData.pincode)) {
      setError("Pincode must be exactly 6 digits");
      return false;
    }

    // Validate mobile number (10 digits)
    if (
      formData.mobileNumber.length !== 10 ||
      !/^\d{10}$/.test(formData.mobileNumber)
    ) {
      setError("Mobile number must be exactly 10 digits");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Reset messages
    setError("");
    setSuccess("");

    // Validate form
    if (!validateForm()) return;

    setLoading(true);

    // Generate unique Enrollment Number
    const enrollmentNumber = generateEnrollmentNumber();

    try {
      // ✅ Use the common API instance
      const response = await api.post("/api/Auth/signup", {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        username: formData.username,
        password: formData.password,
        dateOfBirth: formData.dateOfBirth,
        EnrollmentNumber: enrollmentNumber,
        program: formData.program,
        gender: formData.gender,
        address: formData.address,
        pincode: formData.pincode,
        mobileNumber: formData.mobileNumber,
      });

      console.log("Signup Response:", response.data);

      if (response.data) {
        setSuccess("Registration successful! Redirecting to login...");
        setTimeout(() => navigate("/login"), 2000);
      } else {
        setError(
          response.data.message || "Registration failed. Please try again."
        );
      }
    } catch (err) {
      console.error("Signup Error:", err);
      setError(
        "Registration failed. " +
          (err.response?.data?.message ||
            "Please check your information and try again.")
      );
    } finally {
      setLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  const academicPrograms = ["MCA", "MBA", "MCom", "MSW"];

  const genderOptions = ["Male", "Female", "Other"];

  return (
    <div>
      <Header />
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div
              className="card shadow"
              style={{ borderRadius: "15px", overflow: "hidden" }}
            >
              <div
                className="card-header bg-primary text-white"
                style={{
                  borderBottom: "none",
                }}
              >
                <h3 className="mb-0">Student Registration</h3>
              </div>

              <div
                className="card-body"
                style={{
                  background: "linear-gradient(to bottom, #ffffff, #f8f9fa)",
                }}
              >
                {error && (
                  <div
                    className="alert alert-danger"
                    style={{ borderRadius: "8px" }}
                  >
                    {error}
                  </div>
                )}
                {success && (
                  <div
                    className="alert alert-success"
                    style={{ borderRadius: "8px" }}
                  >
                    {success}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label
                        htmlFor="firstName"
                        className="form-label d-flex align-items-center"
                      >
                        <User size={16} className="me-1 text-primary" />
                        First Name
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label
                        htmlFor="lastName"
                        className="form-label d-flex align-items-center"
                      >
                        <User size={16} className="me-1 text-primary" />
                        Last Name
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label
                        htmlFor="email"
                        className="form-label d-flex align-items-center"
                      >
                        <Mail size={16} className="me-1 text-primary" />
                        Email
                      </label>
                      <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label
                        htmlFor="username"
                        className="form-label d-flex align-items-center"
                      >
                        <User size={16} className="me-1 text-primary" />
                        Username
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="username"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label
                        htmlFor="password"
                        className="form-label d-flex align-items-center"
                      >
                        <Lock size={16} className="me-1 text-primary" />
                        Password
                      </label>
                      <div className="input-group">
                        <input
                          type={showPassword ? "text" : "password"}
                          className="form-control"
                          id="password"
                          name="password"
                          value={formData.password}
                          onChange={handleChange}
                          required
                        />
                        <button
                          className="btn btn-outline-secondary"
                          type="button"
                          onClick={togglePasswordVisibility}
                        >
                          {showPassword ? (
                            <EyeOff size={16} />
                          ) : (
                            <Eye size={16} />
                          )}
                        </button>
                      </div>
                      <div className="form-text">
                        Password must be at least 6 characters long
                      </div>
                    </div>

                    <div className="col-md-6 mb-3">
                      <label
                        htmlFor="confirmPassword"
                        className="form-label d-flex align-items-center"
                      >
                        <Lock size={16} className="me-1 text-primary" />
                        Confirm Password
                      </label>
                      <div className="input-group">
                        <input
                          type={showConfirmPassword ? "text" : "password"}
                          className="form-control"
                          id="confirmPassword"
                          name="confirmPassword"
                          value={formData.confirmPassword}
                          onChange={handleChange}
                          required
                        />
                        <button
                          className="btn btn-outline-secondary"
                          type="button"
                          onClick={toggleConfirmPasswordVisibility}
                        >
                          {showConfirmPassword ? (
                            <EyeOff size={16} />
                          ) : (
                            <Eye size={16} />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label
                        htmlFor="dateOfBirth"
                        className="form-label d-flex align-items-center"
                      >
                        <Calendar size={16} className="me-1 text-primary" />
                        Date of Birth
                      </label>
                      <input
                        type="date"
                        className="form-control"
                        id="dateOfBirth"
                        name="dateOfBirth"
                        value={formData.dateOfBirth}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label
                        htmlFor="gender"
                        className="form-label d-flex align-items-center"
                      >
                        <User size={16} className="me-1 text-primary" />
                        Gender
                      </label>
                      <select
                        className="form-select"
                        id="gender"
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select Gender</option>
                        {genderOptions.map((gender, index) => (
                          <option key={index} value={gender}>
                            {gender}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label
                        htmlFor="mobileNumber"
                        className="form-label d-flex align-items-center"
                      >
                        <Phone size={16} className="me-1 text-primary" />
                        Mobile Number
                      </label>
                      <input
                        type="tel"
                        className="form-control"
                        id="mobileNumber"
                        name="mobileNumber"
                        value={formData.mobileNumber}
                        onChange={handleChange}
                        maxLength="10"
                        pattern="\d{10}"
                        placeholder="Enter 10-digit mobile number"
                        required
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label
                        htmlFor="program"
                        className="form-label d-flex align-items-center"
                      >
                        <BookOpen size={16} className="me-1 text-primary" />
                        Course
                      </label>
                      <select
                        className="form-select"
                        id="program"
                        name="program"
                        value={formData.program}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Select Course</option>
                        {academicPrograms.map((program, index) => (
                          <option key={index} value={program}>
                            {program}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label
                        htmlFor="pincode"
                        className="form-label d-flex align-items-center"
                      >
                        <MapPin size={16} className="me-1 text-primary" />
                        Pincode
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="pincode"
                        name="pincode"
                        value={formData.pincode}
                        onChange={handleChange}
                        maxLength="6"
                        pattern="\d{6}"
                        placeholder="Enter 6-digit pincode"
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label
                      htmlFor="address"
                      className="form-label d-flex align-items-center"
                    >
                      <Home size={16} className="me-1 text-primary" />
                      Address
                    </label>
                    <textarea
                      className="form-control"
                      id="address"
                      name="address"
                      rows="3"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="Enter your full address"
                      required
                    ></textarea>
                  </div>

                  <div className="d-grid gap-2">
                    <button
                      type="submit"
                      className="btn text-white"
                      disabled={loading}
                      style={{
                        background:
                          "linear-gradient(180deg, #0d6efd 0%, #0a58ca 100%)",
                        borderRadius: "8px",
                        border: "none",
                        padding: "12px",
                        boxShadow:
                          "0 4px 6px rgba(50, 50, 93, 0.11), 0 1px 3px rgba(0, 0, 0, 0.08)",
                      }}
                    >
                      {loading ? (
                        <>
                          <span
                            className="spinner-border spinner-border-sm me-2"
                            role="status"
                            aria-hidden="true"
                          ></span>
                          Creating Account...
                        </>
                      ) : (
                        "Create Account"
                      )}
                    </button>
                  </div>

                  <div className="text-center mt-4">
                    <p>
                      Already have an account?{" "}
                      <a
                        href="/login"
                        className="fw-bold"
                        style={{
                          color: "var(--bs-primary)",
                          textDecoration: "none",
                        }}
                      >
                        Log in
                      </a>
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Signup;
