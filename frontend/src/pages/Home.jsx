import { useState, useEffect } from "react";
import React, { useRef } from "react";
import StudentIllustration from "../assets/student-illustration.png";
import {
  Bell,
  ChevronRight,
  Award,
  BookOpen,
  Calendar,
  Users,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";

const Home = () => {
  const navigate = useNavigate();
  const footerRef = useRef(null);

  // News data
 const newsItems = [
  {
    id: 1,
    title: "Semester Examination Results Published",
    date: "July 15, 2026",
    desc: "Students can now view their semester examination results through the Examination Portal.",
    tag: "Results",
  },
  {
    id: 2,
    title: "Student Registration Open for 2026–2027",
    date: "July 12, 2026",
    desc: "New students can complete their online registration using the Student Registration portal.",
    tag: "Admission",
  },
  {
    id: 3,
    title: "Academic Calendar Updated",
    date: "July 10, 2026",
    desc: "The academic calendar for the upcoming semester is now available under Quick Links.",
    tag: "Academic",
  },
];

  // Quick links
 const quickLinks = [
  {
    name: "Academic Calendar",
    icon: <Calendar size={20} />,
    path: "/academic-calendar",
  },
  {
    name: "Course Catalog",
    icon: <BookOpen size={20} />,
    path: "/course-catalog",
  },
  {
    name: "Student Services",
    icon: <Users size={20} />,
    path: "/student-services",
  },
  {
    name: "Examination Portal",
    icon: <Award size={20} />,
    path: "/check-result",
  },
];

  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      {/* Navigation - Pass the footerRef to Header */}
      <Header footerRef={footerRef} />

      {/* Hero Section */}
      <div className="bg-primary bg-gradient text-white">
        <div className="container py-5">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <h1 className="display-5 fw-bold mb-3">
                Student Result Management System
              </h1>
              <p className="lead mb-4">
                Access your academic records, track your progress, and stay
                updated with Excellence University's latest announcements.
              </p>
              <div className="d-flex flex-wrap gap-2">
                <button
                  className="btn btn-light text-primary d-flex align-items-center"
                  onClick={() => navigate("/check-result")}
                >
                  Check Results <ChevronRight size={20} className="ms-1" />
                </button>

                <button
                    className="btn btn-info text-white d-flex align-items-center"
                     onClick={() => navigate("/about-srms")}
>
                  Learn More <ChevronRight size={20} className="ms-1" />
                </button>
              </div>
            </div>
         <div className="col-lg-6 d-none d-lg-block">

            {/* Illustration */}
               <div className="text-center mb-4">
                <img
                   src={StudentIllustration}
                   alt="Students Learning"
                   className="img-fluid"
                           style={{
                          maxHeight: "280px",
                          objectFit: "contain",
            }}
                    />
         </div>

  {/* Statistics Card */}
  <div className="card bg-white bg-opacity-10 border-0 shadow-lg">
                <div className="card-body">
                  <div className="d-flex align-items-center mb-4">
                    <div
                      className="d-flex align-items-center justify-content-center bg-primary bg-opacity-50 rounded-circle"
                      style={{ width: "48px", height: "48px" }}
                    >
                      <Award className="text-white" size={28} />
                    </div>
                    <div className="ms-3">
                      <h3 className="fw-semibold mb-0">Excellence Stats</h3>
                      <p className="small text-white text-opacity-75 mb-0">
                        Academic year 2024-2025
                      </p>
                    </div>
                  </div>
                  <div className="row g-3">
                    <div className="col-6">
                      <div className="p-3 rounded-4 bg-white bg-opacity-10 shadow-sm">
                        <div className="fs-4 fw-bold">98%</div>
                        <div className="small text-white text-opacity-75">
                          Passing Rate
                        </div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="p-3 rounded-4 bg-white bg-opacity-10 shadow-sm">
                        <div className="fs-4 fw-bold">12,500+</div>
                        <div className="small text-white text-opacity-75">
                          Students
                        </div>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="p-3 rounded-4 bg-white bg-opacity-10 shadow-sm">
                        <div className="fs-4 fw-bold">45+</div>
                        <div className="small text-white text-opacity-75">
                          Programs
                        </div>
                      </div>
                    </div>
                    <div className="col-6">
                     <div className="p-3 rounded-4 bg-white bg-opacity-10 shadow-sm">
                        <div className="fs-4 fw-bold">250+</div>
                        <div className="small text-white text-opacity-75">
                          Faculty
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Links Section */}
      <div className="bg-white py-5">
        <div className="container">
          <h2 className="fw-bold mb-4">Quick Links</h2>
          <div className="row row-cols-2 row-cols-md-4 g-3">
            {quickLinks.map((link, index) => (
              <div className="col" key={index}>
               <div
                   onClick={() => navigate(link.path)}
                    className="d-flex align-items-center p-3 bg-light rounded text-decoration-none text-dark link-primary"
                   style={{ cursor: "pointer" }}
                >
                  <div
                    className="d-flex align-items-center justify-content-center bg-primary bg-opacity-10 rounded-circle"
                    style={{ width: "40px", height: "40px" }}
                  >
                    {link.icon}
                  </div>
                  <span className="ms-2 fw-medium">{link.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* News Section */}
      <div className="bg-light py-5">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="fw-bold mb-0">University Updates</h2>
            <a
              href="#"
              className="text-primary d-flex align-items-center text-decoration-none"
            >
              View All <ArrowRight size={16} className="ms-1" />
            </a>
          </div>

          <div className="row row-cols-1 row-cols-md-3 g-4" style={{backgroundcolor:"red"}}>
            {newsItems.map((item) => (
              <div className="col" key={item.id}>
                <div className="card h-100 border-top border-primary border-4">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <span className="badge bg-primary bg-opacity-10 text-primary">
                        {item.tag}
                      </span>
                      <small className="text-muted">{item.date}</small>
                    </div>
                    <h5 className="card-title fw-semibold">{item.title}</h5>
                    <p className="card-text text-secondary">{item.desc}</p>
                    <a
                      href="#"
                      className="d-flex align-items-center text-primary fw-medium text-decoration-none"
                    >
                      Read More <ChevronRight size={16} className="ms-1" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary text-white py-5">
        <div className="container text-center">
          <div className="d-inline-flex align-items-center justify-content-center bg-primary bg-opacity-50 p-2 rounded-circle mb-3">
            <Bell size={24} />
          </div>
          <h2 className="fs-2 fw-bold mb-3">
            Stay Updated with Excellence University
          </h2>
          <p
            className="text-white text-opacity-75 mx-auto mb-4"
            style={{ maxWidth: "600px" }}
          >
            Get the latest news, events, and important announcements directly to
            your inbox.
          </p>
          <div className="row justify-content-center">
            <div className="col-lg-5">
              <div className="input-group mb-3">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Enter your email"
                  aria-label="Email address"
                />
                <button className="btn btn-dark" type="button">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Use forwardRef to access the footer */}
      <Footer ref={footerRef} />
    </div>
  );
};

export default Home;
