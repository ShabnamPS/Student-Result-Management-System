import React, { useState, useEffect } from "react";
import {
  Search,
  Users,
  BookOpen,
  Plus,
  GraduationCap,
  UserCheck,
  AlertCircle,
  Filter,
  User,
  LogOut
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../services/api";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [selectedProgram, setSelectedProgram] = useState("");
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const programs = [
    {
      value: "MCA",
      label: "Master of Computer Applications",
      badge: "primary",
    },
    {
      value: "MBA",
      label: "Master of Business Administration",
      badge: "success",
    },
    { value: "MCOM", label: "Master of Commerce", badge: "info" },
    { value: "MSW", label: "Master of Social Work", badge: "warning" },
  ];
  const handleProgramChange = async (e) => {
    const program = e.target.value;
    setSelectedProgram(program);
    setError("");
    setSearchTerm("");

    if (program) {
      setLoading(true);
      try {
        // ✅ Use your Axios instance
        const response = await api.get(
          `/api/Auth/students/by-program/${program}`
        );
        console.log("Program Students Response:", response.data);

        // ✅ Adjust according to your backend response format
        if (response.data.success) {
          const formatted = response.data.data.map((s, index) => ({
            id: index + 1,
            name: `${s.firstName} ${s.lastName}`,
            enrollmentNumber: s.enrollmentNumber,
            firstName: s.firstName,
            lastName: s.lastName,
          }));
          setStudents(formatted);
          setFilteredStudents(formatted);
        } else {
          setStudents([]);
          setFilteredStudents([]);
          setError("No students found for this program");
        }
      } catch (error) {
        console.error("Fetch error:", error);
        setStudents([]);
        setFilteredStudents([]);
        setError("Failed to fetch students. Please check your connection.");
      } finally {
        setLoading(false);
      }
    } else {
      setStudents([]);
      setFilteredStudents([]);
    }
  };

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);

    if (term) {
      const filtered = students.filter(
        (student) =>
          student.name.toLowerCase().includes(term) ||
          student.enrollmentNumber.toLowerCase().includes(term)
      );
      setFilteredStudents(filtered);
    } else {
      setFilteredStudents(students);
    }
  };

  const handleAddResult = (student) => 
    {
    navigate("/add-result", 
      {
      state:
       {
        enrollmentNumber: student.enrollmentNumber,
        programName: selectedProgram,
      },
    });
  };
  const handleLogout = () => {
  localStorage.clear(); // removes stored login info
  navigate("/"); // redirect to home/login page
};

 


  const selectedProgramInfo = programs.find((p) => p.value === selectedProgram);

  return (
    <div
      className="container-fluid py-4"
      style={{ backgroundColor: "#f8f9fa", minHeight: "100vh" }}
    >
      <div className="container">
        {/* Header */}
        <div className="row mb-4">
          <div className="col-12">
           <div className="d-flex justify-content-between align-items-center mb-4">

  {/* Left side */}
  <div className="d-flex align-items-center">
    <div className="bg-primary rounded-3 p-3 me-3">
      <GraduationCap size={30} className="text-white" />
    </div>

    <div>
      <h2 className="fw-bold mb-0">Admin Dashboard</h2>
      <small className="text-muted">
        Manage student results and academic records
      </small>
    </div>
  </div>

  {/* Right side */}
  <div className="d-flex align-items-center">

    <div className="me-3 text-end">
      <div className="fw-semibold">Admin</div>
      <small className="text-muted">Result Manager</small>
    </div>

    <button
      className="btn btn-outline-danger d-flex align-items-center"
      onClick={handleLogout}
    >
      <LogOut size={18} className="me-2" />
      Logout
    </button>

  </div>

</div>
          </div>
        </div>

        {/* Program Selection Card */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="card shadow-sm border-0">
              <div className="card-header bg-white py-3">
             <div className="d-flex align-items-center mb-3">
                  <BookOpen size={20} className="text-primary me-2" />
                  <h5 className="card-title mb-0 fw-semibold">
                    Select Academic Program
                  </h5>
                </div>
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-md-6">
                    <select
                      className="form-select form-select-lg"
                      value={selectedProgram}
                      onChange={handleProgramChange}
                    >
                      <option value="">
                        Choose a program to get started...
                      </option>
                      {programs.map((program) => (
                        <option key={program.value} value={program.value}>
                          {program.label} ({program.value})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-6 mt-3 mt-md-0">
                    {selectedProgramInfo && (
                      <div className="d-flex align-items-center h-100">
                        <span
                          className={`badge bg-${selectedProgramInfo.badge} fs-6 px-3 py-2`}
                        >
                          {selectedProgramInfo.label}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Search and Filter Section */}
        {selectedProgram && (
          <div className="row mb-4">
            <div className="col-12">
              <div className="card shadow-sm border-0">
                <div className="card-body">
                  <div className="row align-items-center">
                    <div className="col-md-8">
                      <div className="position-relative">
                        <Search
                          size={20}
                          className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"
                        />
                        <input
                          type="text"
                          className="form-control form-control-lg ps-5"
                          placeholder="Search by name or enrollment number..."
                          value={searchTerm}
                          onChange={handleSearch}
                        />
                      </div>
                    </div>
                    <div className="col-md-4 mt-3 mt-md-0">
                      <div className="d-flex align-items-center justify-content-md-end">
                        <Users size={20} className="text-primary me-2" />
                        <span className="fw-semibold text-dark">
                          {filteredStudents.length} student
                          {filteredStudents.length !== 1 ? "s" : ""} found
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="row">
            <div className="col-12">
              <div className="card shadow-sm border-0">
                <div className="card-body text-center py-5">
                  <div
                    className="spinner-border text-primary mb-3"
                    role="status"
                  >
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <p className="text-muted mb-0 fs-5">Loading students...</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="row mb-4">
            <div className="col-12">
              <div
                className="alert alert-danger d-flex align-items-center"
                role="alert"
              >
                <AlertCircle size={20} className="me-2" />
                <div className="fw-semibold">{error}</div>
              </div>
            </div>
          </div>
        )}

        {/* Students Table */}
        {filteredStudents.length > 0 && !loading && (
          <div className="row">
            <div className="col-12">
              <div className="card shadow-sm border-0">
                <div className="card-header bg-primary text-white py-3">
                  <div className="d-flex align-items-center">
                    <UserCheck size={20} className="me-2" />
                    <h5 className="card-title mb-0 fw-semibold">
                      Student List - {selectedProgramInfo?.label}
                    </h5>
                  </div>
                </div>
                <div className="card-body p-0">
                  <div className="table-responsive">
                    <table className="table table-hover mb-0">
                      <thead className="table-light">
                        <tr>
                          <th className="border-0 py-3 px-4">
                            <span className="text-uppercase fw-semibold text-muted small">
                              Student Information
                            </span>
                          </th>
                          <th className="border-0 py-3 px-4">
                            <span className="text-uppercase fw-semibold text-muted small">
                              Enrollment Number
                            </span>
                          </th>
                          <th className="border-0 py-3 px-4">
                            <span className="text-uppercase fw-semibold text-muted small">
                              Actions
                            </span>
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredStudents.map((student, index) => (
                          <tr key={student.id} className="border-bottom">
                            <td className="py-3 px-4">
                              <div className="d-flex align-items-center">
                                <div
                                  className="bg-primary rounded-circle d-flex align-items-center justify-content-center me-3"
                                  style={{ width: "45px", height: "45px" }}
                                >
                                  <span className="text-white fw-bold">
                                    {student.name
                                      .split(" ")
                                      .map((n) => n[0])
                                      .join("")}
                                  </span>
                                </div>
                                <div>
                                  <div className="fw-semibold text-dark">
                                    {student.name}
                                  </div>
                                  <small className="text-muted">
                                    Student #{index + 1}
                                  </small>
                                </div>
                              </div>
                            </td>
                            <td className="py-3 px-4">
                              <span className="badge bg-light text-dark border px-3 py-2 fs-6">
                                {student.enrollmentNumber}
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <button
                                onClick={() => handleAddResult(student)}
                                className="btn btn-primary btn-lg d-flex align-items-center"
                              >
                                <Plus size={18} className="me-2" />
                                Add Result
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Empty State - No Search Results */}
        {selectedProgram &&
          filteredStudents.length === 0 &&
          !loading &&
          !error &&
          searchTerm && (
            <div className="row">
              <div className="col-12">
                <div className="card shadow-sm border-0">
                  <div className="card-body text-center py-5">
                    <div className="mb-4">
                      <div className="bg-light rounded-circle d-inline-flex p-4 mb-3">
                        <Search size={48} className="text-muted" />
                      </div>
                    </div>
                    <h4 className="fw-bold text-dark mb-2">
                      No Search Results
                    </h4>
                    <p className="text-muted fs-5 mb-4">
                      No students match your search "{searchTerm}" in{" "}
                      {selectedProgram} program.
                    </p>
                    <button
                      className="btn btn-outline-primary"
                      onClick={() => setSearchTerm("")}
                    >
                      Clear Search
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

        {/* Empty State - No Students */}
        {selectedProgram &&
          filteredStudents.length === 0 &&
          !loading &&
          !error &&
          !searchTerm && (
            <div className="row">
              <div className="col-12">
                <div className="card shadow-sm border-0">
                  <div className="card-body text-center py-5">
                    <div className="mb-4">
                      <div className="bg-light rounded-circle d-inline-flex p-4 mb-3">
                        <Users size={48} className="text-muted" />
                      </div>
                    </div>
                    <h4 className="fw-bold text-dark mb-2">
                      No Students Found
                    </h4>
                    <p className="text-muted fs-5">
                      No students are enrolled in {selectedProgram} program yet.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

        {/* Welcome State */}
        {!selectedProgram && (
          <div className="row">
            <div className="col-12">
              <div className="card shadow-sm border-0">
                <div className="card-body text-center py-5">
                  <div className="mb-4">
                    <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex p-4 mb-3">
                      <GraduationCap size={48} className="text-primary" />
                    </div>
                  </div>
                  <h3 className="fw-bold text-dark mb-2">
                    Welcome to Admin Dashboard
                  </h3>
                  <p className="text-muted fs-5 mb-5">
                    Select an academic program above to view and manage student
                    results.
                  </p>

                  <div className="row g-3 justify-content-center">
                    {programs.map((program) => (
                      <div key={program.value} className="col-md-3 col-sm-6">
                        <div className="card h-100 border-2 border-light hover-shadow">
                          <div className="card-body text-center py-4">
                            <div
                              className={`bg-${program.badge} bg-opacity-10 rounded-circle d-inline-flex p-3 mb-3`}
                            >
                              <BookOpen
                                size={24}
                                className={`text-${program.badge}`}
                              />
                            </div>
                            <h6 className="fw-bold text-dark mb-1">
                              {program.value}
                            </h6>
                            <small className="text-muted">
                              {program.label.split(" ").slice(0, 2).join(" ")}
                            </small>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .hover-shadow:hover {
          box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
          transition: box-shadow 0.15s ease-in-out;
        }

        .table-hover tbody tr:hover {
          background-color: rgba(13, 110, 253, 0.05);
        }
      `}</style>
    </div>
  );

};
export default AdminDashboard;
