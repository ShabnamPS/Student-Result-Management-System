import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import { BookOpen, GraduationCap, Clock } from "lucide-react";

const courses = [
  {
    id: 1,
    name: "Master of Computer Applications (MCA)",
    duration: "2 Years",
    level: "Postgraduate",
    description:
      "Focuses on software development, databases, networking, cloud computing, and modern web technologies.",
  },
  {
    id: 2,
    name: "Bachelor of Computer Applications (BCA)",
    duration: "3 Years",
    level: "Undergraduate",
    description:
      "Provides a strong foundation in programming, web development, and computer applications.",
  },
  {
    id: 3,
    name: "B.Sc Computer Science",
    duration: "3 Years",
    level: "Undergraduate",
    description:
      "Covers programming, operating systems, artificial intelligence, and data structures.",
  },
  {
    id: 4,
    name: "Bachelor of Commerce (B.Com)",
    duration: "3 Years",
    level: "Undergraduate",
    description:
      "Develops knowledge in accounting, finance, taxation, and business management.",
  },
];

const CourseCatalog = () => {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />

      <div className="container py-5 flex-grow-1">
        <div className="text-center mb-5">
          <BookOpen size={50} className="text-primary mb-3" />
          <h2 className="fw-bold">Course Catalog</h2>
          <p className="text-muted">
            Explore the academic programs offered by Excellence University.
          </p>
        </div>

        <div className="row g-4">
          {courses.map((course) => (
            <div className="col-md-6" key={course.id}>
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body">

                  <h4 className="text-primary fw-bold">
                    {course.name}
                  </h4>

                  <div className="d-flex mt-3 mb-3">

                    <div className="me-4 d-flex align-items-center">
                      <Clock size={18} className="me-2 text-secondary" />
                      <span>{course.duration}</span>
                    </div>

                    <div className="d-flex align-items-center">
                      <GraduationCap size={18} className="me-2 text-secondary" />
                      <span>{course.level}</span>
                    </div>

                  </div>

                  <p className="text-secondary">
                    {course.description}
                  </p>

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default CourseCatalog;