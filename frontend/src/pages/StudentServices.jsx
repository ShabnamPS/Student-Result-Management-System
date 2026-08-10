import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import {
  UserPlus,
  FileText,
  User,
  LifeBuoy,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const StudentServices = () => {
  const navigate = useNavigate();

  const services = [
    {
      title: "Student Registration",
      description: "Register as a new student.",
      icon: <UserPlus size={40} className="text-primary" />,
      path: "/signup",
    },
    {
      title: "Check Results",
      description: "View semester examination results.",
      icon: <FileText size={40} className="text-success" />,
      path: "/check-result",
    },
    {
      title: "Student Login",
      description: "Login to your student dashboard.",
      icon: <User size={40} className="text-warning" />,
      path: "/login",
    },
    {
      title: "Contact Support",
      description: "Need help? Contact the university support team.",
      icon: <LifeBuoy size={40} className="text-danger" />,
      path: "/contact-support",
    },
  ];

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />

      <div className="container py-5 flex-grow-1">
        <div className="text-center mb-5">
          <h2 className="fw-bold text-primary">Student Services</h2>
          <p className="text-muted">
            Access all important student services from one place.
          </p>
        </div>

        <div className="row g-4">
          {services.map((service, index) => (
            <div className="col-md-6 col-lg-3" key={index}>
              <div className="card h-100 shadow-sm border-0 text-center">
                <div className="card-body">
                  <div className="mb-3">{service.icon}</div>

                  <h5 className="fw-bold">{service.title}</h5>

                  <p className="text-muted">
                    {service.description}
                  </p>

                  <button
                    className="btn btn-primary mt-2"
                    onClick={() => navigate(service.path)}
                  >
                    Open <ArrowRight size={16} className="ms-1" />
                  </button>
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

export default StudentServices;