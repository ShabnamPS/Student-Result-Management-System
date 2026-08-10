import React, { useState } from "react";
import axios from "axios";
import Header from "./Header.jsx";
import api from "../services/api";

const CheckResult = () => {
  const [enrollmentNumber, setEnrollmentNumber] = useState("");
  const [dob, setDob] = useState("");
  const [results, setResults] = useState([]);
  const [studentInfo, setStudentInfo] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCheckResult = async () => {
    setError("");
    setResults([]);
    setStudentInfo(null);

    if (!enrollmentNumber.trim() || !dob.trim()) {
      setError("Please enter both Enrollment Number and Date of Birth.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/api/Auth/check-result", {
        enrollmentNumber,
        dateOfBirth: dob,
      });

      if (response.data && response.data.length > 0) {
        setStudentInfo({
          name: response.data[0].studentFullName,
          enrollment: response.data[0].enrollmentNumber,
          program: response.data[0].program,
        });
        setResults(response.data);
      } else {
        setError("No results found for the provided details.");
      }
    } catch (error) {
      console.error("Error fetching result:", error);
      setError(
        error.response?.data?.message ||
          "Error fetching result. Please check your details."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Header />

      <div className="container mt-5">
        <h2 className="text-center mb-4 text-primary">
          🎓 Student Result Portal
        </h2>

        <div className="row justify-content-center">
          <div className="col-md-6 shadow p-4 rounded bg-light">
            <div className="mb-3">
              <label htmlFor="enrollment" className="form-label">
                Enrollment Number
              </label>
              <input
                type="text"
                id="enrollment"
                className="form-control"
                value={enrollmentNumber}
                onChange={(e) => setEnrollmentNumber(e.target.value)}
                placeholder="Enter your enrollment number"
              />
            </div>

            <div className="mb-3">
              <label htmlFor="dob" className="form-label">
                Date of Birth
              </label>
              <input
                type="date"
                id="dob"
                className="form-control"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
              />
            </div>

            <button
              onClick={handleCheckResult}
              className="btn btn-primary w-100"
            >
              {loading ? "Checking..." : "Check Result"}
            </button>

            {error && <div className="alert alert-danger mt-3">{error}</div>}
          </div>
        </div>

        {studentInfo && (
          <div className="mt-5">
            <h4 className="text-success">✅ Result Found</h4>
            <div className="card mb-4 shadow-sm">
              <div className="card-body">
                <p>
                  <strong>Name:</strong> {studentInfo.name}
                </p>
                <p>
                  <strong>Enrollment Number:</strong> {studentInfo.enrollment}
                </p>
                <p>
                  <strong>Program:</strong> {studentInfo.program}
                </p>
              </div>
            </div>

            <h5 className="mb-3">Subject-wise Results</h5>
            <div className="table-responsive">
              <table className="table table-bordered table-striped">
                <thead className="table-dark">
                  <tr>
                    <th>Subject Name</th>
                    <th>Score</th>
                    <th>Grade</th>
                    <th>Remarks</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((res, index) => (
                    <tr key={index}>
                      {/* Displaying the correct subject name */}
                      <td>{res.subjectName}</td>
                      <td>{res.marks || "N/A"}</td>
                      <td>{res.grade || "N/A"}</td>
                      <td>{res.remarks || "-"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckResult;
