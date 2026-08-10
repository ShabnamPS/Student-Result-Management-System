import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import {
  GraduationCap,
  Target,
  CheckCircle,
  Laptop,
} from "lucide-react";

const AboutSRMS = () => {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />

      <div className="container py-5 flex-grow-1">

        {/* Hero */}
        <div className="text-center mb-5">
          <GraduationCap size={60} className="text-primary mb-3" />
          <h2 className="fw-bold">About Student Result Management System</h2>
          <p className="text-muted">
            A modern web application that simplifies the management and publication
            of student examination results.
          </p>
        </div>

        {/* About */}
        <div className="card shadow-sm border-0 mb-4">
          <div className="card-body">
            <h4 className="text-primary mb-3">About the Project</h4>

            <p>
              The Student Result Management System (SRMS) is designed to
              automate the process of managing academic results. It enables
              students to securely access their examination results online,
              while administrators can efficiently upload, update, and manage
              student records.
            </p>
          </div>
        </div>

        {/* Objective */}
        <div className="card shadow-sm border-0 mb-4">
          <div className="card-body">

            <h4 className="text-primary mb-3">
              <Target className="me-2" size={22} />
              Project Objective
            </h4>

            <p>
              To provide a secure, fast, and user-friendly platform for
              students to access academic results and for administrators to
              manage examination data efficiently.
            </p>

          </div>
        </div>

        {/* Features */}

        <div className="card shadow-sm border-0 mb-4">
          <div className="card-body">

            <h4 className="text-primary mb-3">
              <CheckCircle className="me-2" size={22} />
              Key Features
            </h4>

            <ul className="mb-0">
              <li>Student Registration</li>
              <li>Secure Student Login</li>
              <li>Result Checking</li>
              <li>Admin Dashboard</li>
              <li>Student Record Management</li>
              <li>Responsive User Interface</li>
            </ul>

          </div>
        </div>

        {/* Technology */}

        <div className="card shadow-sm border-0">
          <div className="card-body">

            <h4 className="text-primary mb-3">
              <Laptop className="me-2" size={22} />
              Technology Stack
            </h4>

            <table className="table">
              <tbody>
                <tr>
                  <th>Frontend</th>
                  <td>React.js, Bootstrap</td>
                </tr>

                <tr>
                  <th>Backend</th>
                  <td>ASP.NET Web API</td>
                </tr>

                <tr>
                  <th>Database</th>
                  <td>Microsoft SQL Server</td>
                </tr>

                <tr>
                  <th>IDE</th>
                  <td>Visual Studio Code & Visual Studio</td>
                </tr>

              </tbody>
            </table>

          </div>
        </div>

      </div>

      <Footer />
    </div>
  );
};

export default AboutSRMS;