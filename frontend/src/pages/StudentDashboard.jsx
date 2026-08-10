import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { User, GraduationCap, Book, FileText, BarChart2 } from "lucide-react";
import axios from "axios";
import api from "../services/api";

import Header from "./Header";
import Footer from "./Footer";

const StudentDashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("profile");
  const [studentData, setStudentData] = useState(location.state || null);
  const [loading, setLoading] = useState(!location.state);
  const [results, setResults] = useState([]);
  const [resultsLoading, setResultsLoading] = useState(false);
  const [resultsError, setResultsError] = useState("");
  const [performanceData, setPerformanceData] = useState([]);
  const [performanceLoading, setPerformanceLoading] = useState(false);
  const [performanceError, setPerformanceError] = useState("");

  const {
    firstname,
    lastname,
    username,
    enrollmentNumber,
    dob,
    mobileNumber,
    gender,
    address,
    email,
    program,
  } = studentData || {};

  useEffect(() => {
    if (!studentData) {
      const storedUsername = localStorage.getItem("username");
      if (storedUsername) {
        axios
          .get(
            `https://localhost:7218/api/Auth/student/username/${storedUsername}`
          )
          .then((res) => {
            setStudentData(res.data);
            setLoading(false);
          })
          .catch((err) => {
            console.error("Error fetching student data:", err);
            setLoading(false);
          });
      } else {
        navigate("/login");
      }
    }
  }, [studentData, navigate]);

  // Fetch results when results section is opened
  useEffect(() => {
    if (activeSection === "results" && studentData && enrollmentNumber && dob) {
      fetchResults();
    }
  }, [activeSection, enrollmentNumber, dob]);

  // Fetch performance data when performance section is opened
  useEffect(() => {
    if (
      activeSection === "performance" &&
      studentData &&
      enrollmentNumber &&
      dob
    ) {
      fetchPerformanceData();
    }
  }, [activeSection, enrollmentNumber, dob]);

  const fetchResults = async () => {
    setResultsLoading(true);
    setResultsError("");
    setResults([]);

    try {
      const response = await api.post("/api/Auth/check-result", {
        enrollmentNumber,
        dateOfBirth: dob,
      });

      if (response.data && response.data.length > 0) {
        setResults(response.data);
      } else {
        setResultsError("No results found.");
      }
    } catch (error) {
      console.error("Error fetching results:", error);
      setResultsError(
        error.response?.data?.message || "Error fetching results."
      );
    } finally {
      setResultsLoading(false);
    }
  };

  const fetchPerformanceData = async () => {
    setPerformanceLoading(true);
    setPerformanceError("");
    setPerformanceData([]);

    try {
      const response = await api.post("/api/Auth/check-result", {
        enrollmentNumber,
        dateOfBirth: dob,
      });

      if (response.data && response.data.length > 0) {
        // Group results by semester
        const semesterMap = {};

        response.data.forEach((result) => {
          const sem = result.semester || 1; // Default to semester 1 if not provided

          if (!semesterMap[sem]) {
            semesterMap[sem] = {
              semester: sem,
              subjects: [],
              totalMarks: 0,
              marksObtained: 0,
              hasFailed: false,
            };
          }

          semesterMap[sem].subjects.push(result);
          semesterMap[sem].totalMarks += 100; // Assuming each subject is out of 100
          semesterMap[sem].marksObtained += result.marks || 0;

          if ((result.marks || 0) < 50) {
            semesterMap[sem].hasFailed = true;
          }
        });

        // Convert to array and calculate CGPA for each semester
        const performanceArray = Object.values(semesterMap).map((sem) => ({
          ...sem,
          cgpa: (sem.marksObtained / sem.subjects.length / 10).toFixed(2),
          status: sem.hasFailed ? "Fail" : "Pass",
          subjectCount: sem.subjects.length,
        }));

        // Sort by semester number
        performanceArray.sort((a, b) => a.semester - b.semester);

        setPerformanceData(performanceArray);
      } else {
        setPerformanceError("No performance data found.");
      }
    } catch (error) {
      console.error("Error fetching performance data:", error);
      setPerformanceError(
        error.response?.data?.message || "Error fetching performance data."
      );
    } finally {
      setPerformanceLoading(false);
    }
  };

  const formattedDob = dob
    ? new Date(dob).toLocaleDateString("en-GB").replace(/\//g, "-")
    : "";

  const dashboardSections = [
    { icon: <User size={16} />, name: "profile", label: "Profile" },
    {
      icon: <GraduationCap size={16} />,
      name: "academics",
      label: "Academics",
    },
    { icon: <Book size={16} />, name: "courses", label: "Courses" },
    { icon: <FileText size={16} />, name: "results", label: "Results" },
    {
      icon: <BarChart2 size={16} />,
      name: "performance",
      label: "Performance",
    },
  ];

  const calculateTotals = () => {
    if (results.length === 0) return null;

    const totalMarks = results.reduce((sum, r) => sum + (r.marks || 0), 0);
    const maxMarks = results.length * 100; // Assuming each subject is out of 100
    const hasFailed = results.some((r) => (r.marks || 0) < 50);

    // Simple CGPA calculation (average of all marks / 10)
    const cgpa = (totalMarks / results.length / 10).toFixed(2);

    return { totalMarks, maxMarks, hasFailed, cgpa };
  };

  const calculateOverallPerformance = () => {
    if (performanceData.length === 0) return null;

    const totalMarksObtained = performanceData.reduce(
      (sum, sem) => sum + sem.marksObtained,
      0
    );
    const totalMaxMarks = performanceData.reduce(
      (sum, sem) => sum + sem.totalMarks,
      0
    );
    const overallCGPA = ((totalMarksObtained / totalMaxMarks) * 10).toFixed(2);
    const failedSemesters = performanceData.filter((sem) => sem.hasFailed);
    const passedSemesters = performanceData.filter((sem) => !sem.hasFailed);

    return {
      overallCGPA,
      totalMarksObtained,
      totalMaxMarks,
      failedSemesters,
      passedSemesters,
      totalSemesters: performanceData.length,
    };
  };

  const renderActiveSection = () => {
    switch (activeSection) {
      case "profile":
        return (
          <div className="card">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">Personal Information</h5>
            </div>
            <div className="card-body">
              <div className="row g-3">
                <div className="col-md-6">
                  <strong>Full Name</strong>
                  <p>
                    {firstname} {lastname}
                  </p>
                </div>
                <div className="col-md-6">
                  <strong>Username</strong>
                  <p>{username}</p>
                </div>
                <div className="col-md-6">
                  <strong>Email</strong>
                  <p>{email}</p>
                </div>
                <div className="col-md-6">
                  <strong>Program</strong>
                  <p>{program}</p>
                </div>
                <div className="col-md-6">
                  <strong>Enrollment Number</strong>
                  <p>{enrollmentNumber}</p>
                </div>
                <div className="col-md-6">
                  <strong>Date of Birth</strong>
                  <p>{formattedDob}</p>
                </div>
                <div className="col-md-6">
                  <strong>Gender</strong>
                  <p>{gender}</p>
                </div>
                <div className="col-md-6">
                  <strong>Mobile Number</strong>
                  <p>{mobileNumber}</p>
                </div>
                <div className="col-12">
                  <strong>Address</strong>
                  <p>{address}</p>
                </div>
              </div>
            </div>
          </div>
        );

      case "academics":
        return (
          <div className="card shadow-sm">
            <div className="card-body">
              <h2 className="card-title h4 text-primary mb-4">
                Academic Information
              </h2>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <h5>Academic Calendar</h5>
                  <ul className="list-group">
                    <li className="list-group-item">
                      Semester Start: 1st August 2024
                    </li>
                    <li className="list-group-item">
                      Mid-Term Exams: 15th October 2024
                    </li>
                    <li className="list-group-item">
                      Final Exams: 10th December 2024
                    </li>
                    <li className="list-group-item">
                      Result Declaration: 15th January 2025
                    </li>
                  </ul>
                </div>

                <div className="col-md-6 mb-3">
                  <h5>Grading System</h5>
                  <table className="table table-sm table-bordered">
                    <thead className="table-light">
                      <tr>
                        <th>Grade</th>
                        <th>Marks Range</th>
                        <th>Grade Point</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>A+</td>
                        <td>90 – 100</td>
                        <td>10</td>
                      </tr>
                      <tr>
                        <td>A</td>
                        <td>80 – 89</td>
                        <td>9</td>
                      </tr>
                      <tr>
                        <td>B+</td>
                        <td>70 – 79</td>
                        <td>8</td>
                      </tr>
                      <tr>
                        <td>B</td>
                        <td>60 – 69</td>
                        <td>7</td>
                      </tr>
                      <tr>
                        <td>C</td>
                        <td>50 – 59</td>
                        <td>6</td>
                      </tr>
                      <tr>
                        <td>F</td>
                        <td>Below 50</td>
                        <td>0</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        );

      case "courses":
        return (
          <div className="card shadow-sm">
            <div className="card-body">
              <h2 className="card-title h4 text-primary mb-4">
                Available Programs & Courses
              </h2>

              <div className="row row-cols-1 row-cols-md-2 g-3">
                {[
                  { name: "MCA", duration: "2 Years", seats: 60 },
                  { name: "MBA", duration: "2 Years", seats: 120 },
                  { name: "LAW", duration: "5 Years (Integrated)", seats: 80 },
                  { name: "BBA", duration: "3 Years", seats: 100 },
                  { name: "BCA", duration: "3 Years", seats: 90 },
                  { name: "B.Com", duration: "3 Years", seats: 100 },
                ].map((course, index) => (
                  <div key={index} className="col">
                    <div className="card h-100 border-primary">
                      <div className="card-body">
                        <h5 className="card-title">{course.name}</h5>
                        <p className="card-text">Duration: {course.duration}</p>
                        <p className="card-text">Total Seats: {course.seats}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case "results":
        return (
          <div className="card shadow-sm">
            <div className="card-body">
              <h2 className="card-title h4 text-success mb-4">
                Semester Result
              </h2>

              <h5 className="mb-3">
                Student: {firstname} {lastname}
              </h5>
              <h6 className="mb-3">Program: {program}</h6>

              {resultsLoading && (
                <div className="text-center py-4">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <p className="mt-2">Loading results...</p>
                </div>
              )}

              {resultsError && (
                <div className="alert alert-warning">{resultsError}</div>
              )}

              {!resultsLoading && !resultsError && results.length > 0 && (
                <>
                  <div className="table-responsive">
                    <table className="table table-bordered table-hover">
                      <thead className="table-light">
                        <tr>
                          <th>Subject Name</th>
                          <th>Marks Obtained</th>
                          <th>Grade</th>
                          <th>Remarks</th>
                        </tr>
                      </thead>
                      <tbody>
                        {results.map((result, index) => (
                          <tr key={index}>
                            <td>{result.subjectName}</td>
                            <td>{result.marks || "N/A"}</td>
                            <td>{result.grade || "N/A"}</td>
                            <td>
                              {result.remarks ||
                                ((result.marks || 0) >= 50 ? (
                                  "Pass"
                                ) : (
                                  <span className="text-danger">Fail</span>
                                ))}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {calculateTotals() && (
                    <div className="mt-4">
                      <strong>Total Marks:</strong>{" "}
                      {calculateTotals().totalMarks} /{" "}
                      {calculateTotals().maxMarks} &nbsp; | &nbsp;
                      <strong>Result:</strong>{" "}
                      <span
                        className={
                          calculateTotals().hasFailed
                            ? "text-danger"
                            : "text-success"
                        }
                      >
                        {calculateTotals().hasFailed ? "FAIL" : "PASS"}
                      </span>{" "}
                      &nbsp; | &nbsp;
                      <strong>CGPA:</strong> {calculateTotals().cgpa}
                    </div>
                  )}
                </>
              )}

              {!resultsLoading && !resultsError && results.length === 0 && (
                <div className="alert alert-info">
                  No results available yet.
                </div>
              )}
            </div>
          </div>
        );

      case "performance":
        const overallStats = calculateOverallPerformance();

        return (
          <div className="card shadow-sm">
            <div className="card-body">
              <h2 className="card-title h4 text-info mb-4">
                Academic Performance Overview
              </h2>

              <h5 className="mb-3">
                Student: {firstname} {lastname}
              </h5>
              <h6 className="mb-3">Program: {program}</h6>

              {performanceLoading && (
                <div className="text-center py-4">
                  <div className="spinner-border text-info" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <p className="mt-2">Loading performance data...</p>
                </div>
              )}

              {performanceError && (
                <div className="alert alert-warning">{performanceError}</div>
              )}

              {!performanceLoading &&
                !performanceError &&
                performanceData.length > 0 && (
                  <>
                    {/* Performance Summary Cards */}
                    <div className="row mb-4">
                      <div className="col-md-3 mb-3">
                        <div className="card bg-primary text-white">
                          <div className="card-body text-center">
                            <h6 className="card-title">Overall CGPA</h6>
                            <h3 className="mb-0">
                              {overallStats?.overallCGPA || "N/A"}
                            </h3>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-3 mb-3">
                        <div className="card bg-success text-white">
                          <div className="card-body text-center">
                            <h6 className="card-title">Semesters Passed</h6>
                            <h3 className="mb-0">
                              {overallStats?.passedSemesters.length || 0}
                            </h3>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-3 mb-3">
                        <div className="card bg-danger text-white">
                          <div className="card-body text-center">
                            <h6 className="card-title">Semesters Failed</h6>
                            <h3 className="mb-0">
                              {overallStats?.failedSemesters.length || 0}
                            </h3>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-3 mb-3">
                        <div className="card bg-info text-white">
                          <div className="card-body text-center">
                            <h6 className="card-title">Total Marks</h6>
                            <h3 className="mb-0">
                              {overallStats?.totalMarksObtained}/
                              {overallStats?.totalMaxMarks}
                            </h3>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Semester-wise Performance Table */}
                    <div className="table-responsive">
                      <table className="table table-striped table-bordered">
                        <thead className="table-light">
                          <tr>
                            <th>Semester</th>
                            <th>Subjects</th>
                            <th>Total Marks</th>
                            <th>Marks Obtained</th>
                            <th>CGPA</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {performanceData.map((sem, index) => (
                            <tr key={index}>
                              <td>{sem.semester}</td>
                              <td>{sem.subjectCount}</td>
                              <td>{sem.totalMarks}</td>
                              <td>{sem.marksObtained}</td>
                              <td>
                                <span
                                  className={`badge ${
                                    parseFloat(sem.cgpa) >= 8
                                      ? "bg-success"
                                      : parseFloat(sem.cgpa) >= 6
                                      ? "bg-primary"
                                      : parseFloat(sem.cgpa) >= 5
                                      ? "bg-warning"
                                      : "bg-danger"
                                  }`}
                                >
                                  {sem.cgpa}
                                </span>
                              </td>
                              <td>
                                <span
                                  className={`badge ${
                                    sem.status === "Pass"
                                      ? "bg-success"
                                      : "bg-danger"
                                  }`}
                                >
                                  {sem.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Overall Summary */}
                    {overallStats && (
                      <div className="mt-4 p-3 bg-light rounded">
                        <h5 className="mb-3">Overall Summary</h5>
                        <div className="row">
                          <div className="col-md-6">
                            <p>
                              <strong>Overall CGPA:</strong>{" "}
                              <span
                                className={`badge ${
                                  parseFloat(overallStats.overallCGPA) >= 8
                                    ? "bg-success"
                                    : parseFloat(overallStats.overallCGPA) >= 6
                                    ? "bg-primary"
                                    : parseFloat(overallStats.overallCGPA) >= 5
                                    ? "bg-warning"
                                    : "bg-danger"
                                } fs-6`}
                              >
                                {overallStats.overallCGPA}
                              </span>
                            </p>
                            <p>
                              <strong>Total Semesters Completed:</strong>{" "}
                              {overallStats.totalSemesters}
                            </p>
                          </div>
                          <div className="col-md-6">
                            <p>
                              <strong>Overall Result:</strong>{" "}
                              {overallStats.failedSemesters.length > 0 ? (
                                <span className="text-danger">
                                  Supplementary Required in Semester(s):{" "}
                                  {overallStats.failedSemesters
                                    .map((s) => s.semester)
                                    .join(", ")}
                                </span>
                              ) : (
                                <span className="text-success">All Clear</span>
                              )}
                            </p>
                            <p>
                              <strong>Academic Standing:</strong>{" "}
                              {parseFloat(overallStats.overallCGPA) >= 8 ? (
                                <span className="text-success">Excellent</span>
                              ) : parseFloat(overallStats.overallCGPA) >= 7 ? (
                                <span className="text-primary">Very Good</span>
                              ) : parseFloat(overallStats.overallCGPA) >= 6 ? (
                                <span className="text-info">Good</span>
                              ) : parseFloat(overallStats.overallCGPA) >= 5 ? (
                                <span className="text-warning">Average</span>
                              ) : (
                                <span className="text-danger">
                                  Need Improvement
                                </span>
                              )}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                )}

              {!performanceLoading &&
                !performanceError &&
                performanceData.length === 0 && (
                  <div className="alert alert-info">
                    No performance data available yet.
                  </div>
                )}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-light min-vh-100">
      <Header />
      <div className="container py-5">
        <div className="row">
          {/* Sidebar */}
          <div className="col-md-3">
            <div className="card mb-4">
              <div className="card-body text-center">
                <div className="mb-3">
                  <User size={32} className="text-primary" />
                </div>
                <h5 className="card-title mb-1">
                  {firstname} {lastname}
                </h5>
                <p className="text-muted mb-3">{enrollmentNumber}</p>
                <ul className="list-group text-start">
                  {dashboardSections.map((section) => (
                    <li
                      key={section.name}
                      className={`list-group-item list-group-item-action ${
                        activeSection === section.name ? "active" : ""
                      }`}
                      onClick={() => setActiveSection(section.name)}
                      style={{ cursor: "pointer" }}
                    >
                      {section.icon}{" "}
                      <span className="ms-2">{section.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="col-md-9">{renderActiveSection()}</div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default StudentDashboard;
