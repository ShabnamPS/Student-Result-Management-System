import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import {
  Mail,
  Phone,
  MapPin,
  Send,
} from "lucide-react";

const ContactSupport = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    enrollment: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // EmailJS will be added here later
    alert("Email sending will be connected in the next step.");
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />

      <div className="container py-5 flex-grow-1">

        <div className="text-center mb-5">
          <h2 className="fw-bold text-primary">
            Contact Student Support
          </h2>

          <p className="text-muted">
            Have a question? We're here to help.
          </p>
        </div>

        <div className="row">

          {/* Contact Details */}

          <div className="col-lg-4 mb-4">

            <div className="card shadow-sm border-0 h-100">

              <div className="card-body">

                <h4 className="fw-bold mb-4">
                  Contact Information
                </h4>

                <div className="d-flex mb-4">

                  <Mail className="text-primary me-3" />

                  <div>
                    <h6>Email</h6>
                    <p className="text-muted mb-0">
                      support@excellenceuniversity.edu
                    </p>
                  </div>

                </div>

                <div className="d-flex mb-4">

                  <Phone className="text-success me-3" />

                  <div>
                    <h6>Phone</h6>
                    <p className="text-muted mb-0">
                      +91 98765 43210
                    </p>
                  </div>

                </div>

                <div className="d-flex">

                  <MapPin className="text-danger me-3" />

                  <div>
                    <h6>Address</h6>
                    <p className="text-muted mb-0">
                      Excellence University
                      <br />
                      123 University Avenue<br/>

Excellence City, EX 12345<br/>

Phone: (123) 456-7890<br/>
                    </p>
                  </div>

                </div>

              </div>

            </div>

          </div>

          {/* Contact Form */}

          <div className="col-lg-8">

            <div className="card shadow-sm border-0">

              <div className="card-body">

                <form onSubmit={handleSubmit}>

                  <div className="row">

                    <div className="col-md-6 mb-3">

                      <label className="form-label">
                        Student Name
                      </label>

                      <input
                        type="text"
                        className="form-control"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />

                    </div>

                    <div className="col-md-6 mb-3">

                      <label className="form-label">
                        Email Address
                      </label>

                      <input
                        type="email"
                        className="form-control"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />

                    </div>

                  </div>

                  <div className="mb-3">

                    <label className="form-label">
                      Enrollment Number
                    </label>

                    <input
                      type="text"
                      className="form-control"
                      name="enrollment"
                      value={formData.enrollment}
                      onChange={handleChange}
                    />

                  </div>

                  <div className="mb-3">

                    <label className="form-label">
                      Subject
                    </label>

                    <input
                      type="text"
                      className="form-control"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    />

                  </div>

                  <div className="mb-4">

                    <label className="form-label">
                      Message
                    </label>

                    <textarea
                      rows="5"
                      className="form-control"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    ></textarea>

                  </div>

                  <button
                    className="btn btn-primary"
                    type="submit"
                  >
                    <Send size={18} className="me-2" />
                    Send Message
                  </button>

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

export default ContactSupport;