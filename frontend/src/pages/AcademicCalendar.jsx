import React from "react";
import Header from "./Header";
import Footer from "./Footer";

const AcademicCalendar = () => {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />

      <div className="container py-5 flex-grow-1">
        <h2 className="fw-bold text-primary mb-4">Academic Calendar</h2>

        <div className="card shadow-sm">
          <div className="card-body">
            <table className="table table-bordered">
              <thead className="table-primary">
                <tr>
                  <th>Event</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Semester Begins</td>
                  <td>01 August 2026</td>
                </tr>
                <tr>
                  <td>Internal Examination</td>
                  <td>15 September 2026</td>
                </tr>
                <tr>
                  <td>Semester Examination</td>
                  <td>10 December 2026</td>
                </tr>
                <tr>
                  <td>Result Publication</td>
                  <td>15 January 2027</td>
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

export default AcademicCalendar;