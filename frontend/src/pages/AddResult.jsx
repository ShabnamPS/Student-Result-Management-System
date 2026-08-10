import React, { useState } from "react";
import {
  ArrowLeftCircle,
  BookOpen,
  User,
  Hash,
  Award,
  CheckCircle,
} from "lucide-react";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const AddResult = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const enrollmentNumber = location.state?.enrollmentNumber || "";
  const programName = location.state?.programName || "";

  const [subjectCode, setSubjectCode] = useState("");
  const [marks, setMarks] = useState("");
  const [grade, setGrade] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);

    const resultData = {
      EnrollmentNumber: enrollmentNumber,
      SubjectID: parseInt(subjectCode), // ensure number
      Marks: parseInt(marks), // ensure number
      Grade: grade,
      Program: programName,
    };

    try {
      const response = await api.post("/api/Auth/save-result", resultData);

      if (response.status === 200 || response.status === 201) {
        alert("✅ Result saved successfully!");
      } else {
        console.error("Error saving result:", response.data);
        alert("❌ Failed to save result.");
      }
    } catch (error) {
      console.error("Network error:", error);
      alert("⚠️ Something went wrong while saving the result.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <link
        href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/css/bootstrap.min.css"
        rel="stylesheet"
      />
      <style jsx>{`
        .main-container {
          background-color: #f0f2f5;
          min-height: 100vh;
        }

        .form-card {
          background: white;
          border: 1px solid #dee2e6;
        }

        .btn-primary-custom {
          background-color: #0d6efd;
          border-color: #0d6efd;
        }

        .btn-primary-custom:hover {
          background-color: #0b5ed7;
          border-color: #0a58ca;
        }

        .static-input {
          padding: 0.375rem 0.75rem;
          background-color: #e9ecef;
          border: 1px solid #ced4da;
          border-radius: 0.375rem;
        }
      `}</style>

      <div className="main-container d-flex align-items-center justify-content-center">
        <div className="container py-5">
          <div className="row justify-content-center">
            <div className="col-12 col-md-8 col-lg-6">
              {/* Header */}
              <div className="text-center mb-4">
                <div
                  className="d-inline-flex align-items-center justify-content-center bg-primary rounded-circle mb-3"
                  style={{ width: "60px", height: "60px" }}
                >
                  <BookOpen className="text-white" size={28} />
                </div>
                <h1 className="h3 fw-bold text-dark mb-2">
                  Add Student Result
                </h1>
                <p className="text-muted">Enter academic performance details</p>
              </div>

              {/* Form Card */}
              <div className="form-card rounded shadow-sm p-4">
                <div className="row g-4">
                  {/* Enrollment Number */}
                  <div className="col-md-12">
                    <label className="form-label fw-semibold d-flex align-items-center gap-2 mb-1">
                      <User className="text-primary" size={16} />
                      Enrollment Number
                    </label>
                    <div className="static-input">{enrollmentNumber}</div>
                  </div>

                  {/* Program Name */}
                  <div className="col-md-12">
                    <label className="form-label fw-semibold d-flex align-items-center gap-2 mb-1">
                      <BookOpen className="text-info" size={16} />
                      Program Name
                    </label>
                    <div className="static-input">{programName}</div>
                  </div>

                  {/* Subject Code */}
                  <div className="col-md-6">
                    <label className="form-label fw-semibold d-flex align-items-center gap-2">
                      <Hash className="text-secondary" size={16} />
                      Subject Code
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      value={subjectCode}
                      onChange={(e) => setSubjectCode(e.target.value)}
                      placeholder="e.g. CS101"
                      required
                    />
                  </div>

                  {/* Marks */}
                  <div className="col-md-6">
                    <label className="form-label fw-semibold d-flex align-items-center gap-2">
                      <CheckCircle className="text-success" size={16} />
                      Marks
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      value={marks}
                      onChange={(e) => setMarks(e.target.value)}
                      placeholder="0 - 100"
                      min="0"
                      max="100"
                      required
                    />
                  </div>

                  {/* Grade */}
                  <div className="col-md-12">
                    <label className="form-label fw-semibold d-flex align-items-center gap-2">
                      <Award className="text-warning" size={16} />
                      Grade
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      value={grade}
                      onChange={(e) => setGrade(e.target.value)}
                      placeholder="A+ / B / C+"
                      required
                    />
                  </div>
                </div>

                {/* Action Buttons */}
                <hr className="my-4" />
                <div className="d-flex justify-content-between">
                  <button
                    type="button"
                    onClick={() => navigate("/admin-dashboard")}
                    className="btn btn-outline-secondary d-flex align-items-center gap-2"
                  >
                    <ArrowLeftCircle size={18} />
                    <span>Back</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="btn btn-primary-custom d-flex align-items-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div
                          className="spinner-border spinner-border-sm"
                          role="status"
                        >
                          <span className="visually-hidden">Loading...</span>
                        </div>
                        <span>Saving...</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle size={18} />
                        <span>Save Result</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddResult;
