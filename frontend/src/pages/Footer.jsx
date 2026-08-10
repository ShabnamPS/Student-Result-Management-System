import React, { forwardRef } from "react";

const Footer = forwardRef((props, ref) => {
  return (
    <div>
      <footer ref={ref} className="bg-dark text-white-50 mt-auto">
        <div className="container py-5">
          <div className="row g-4">
            <div className="col-lg-3 col-md-6">
              <div className="d-flex align-items-center mb-3">
                <div
                  className="d-flex align-items-center justify-content-center bg-primary rounded-circle"
                  style={{ width: "40px", height: "40px" }}
                >
                  <span className="text-white fw-bold fs-5">EU</span>
                </div>
                <span className="ms-2 fw-bold fs-5 text-white">
                  Excellence University
                </span>
              </div>
              <p className="small mb-3">
                Empowering students to achieve academic excellence and
                professional success since 1985.
              </p>
              <div className="d-flex gap-3">
                <a href="#" className="text-secondary link-light">
                  <svg
                    className="bi"
                    width="20"
                    height="20"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                </a>
                <a href="#" className="text-secondary link-light">
                  <svg
                    className="bi"
                    width="20"
                    height="20"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 5.523 4.477 10 10 10s10-4.477 10-10c0-5.523-4.477-10-10-10zm5.23 7.57l-1.38.2c-.51-.5-1.26-.82-2.09-.82-1.6 0-2.9 1.3-2.9 2.9 0 .23.03.45.08.66-2.42-.12-4.58-1.28-6.02-3.04-.25.43-.4.93-.4 1.47 0 1.01.51 1.89 1.28 2.42-.48-.02-.92-.15-1.31-.37v.04c0 1.41 1 2.58 2.33 2.85-.24.07-.5.1-.76.1-.19 0-.37-.02-.55-.05.37 1.15 1.43 1.99 2.69 2.01-.99.77-2.22 1.24-3.56 1.24-.23 0-.46-.01-.68-.04 1.28.82 2.8 1.3 4.43 1.3 5.32 0 8.24-4.41 8.24-8.24 0-.12 0-.25-.01-.37.57-.41 1.06-.92 1.45-1.5-.52.23-1.08.39-1.67.46.6-.36 1.06-.93 1.28-1.62-.56.33-1.18.58-1.85.71z" />
                  </svg>
                </a>
                <a href="#" className="text-secondary link-light">
                  <svg
                    className="bi"
                    width="20"
                    height="20"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M16.98 0a6.9 6.9 0 0 1 5.08 1.98A6.94 6.94 0 0 1 24 7.02v9.96c0 2.08-.68 3.87-1.98 5.13A7.14 7.14 0 0 1 16.94 24H7.06a7.06 7.06 0 0 1-5.03-1.89A6.96 6.96 0 0 1 0 16.94V7.02C0 2.8 2.8 0 7.02 0h9.96zm.05 2.23H7.06c-1.45 0-2.7.43-3.53 1.25a4.82 4.82 0 0 0-1.3 3.54v9.92c0 1.5.43 2.7 1.3 3.58a5 5 0 0 0 3.53 1.25h9.88a5 5 0 0 0 3.53-1.25 4.73 4.73 0 0 0 1.4-3.54V7.02c0-1.5-.47-2.7-1.3-3.54a4.82 4.82 0 0 0-3.54-1.25zM12 5.76c3.39 0 6.2 2.8 6.2 6.2a6.2 6.2 0 0 1-12.4 0 6.2 6.2 0 0 1 6.2-6.2zm0 2.22a3.99 3.99 0 0 0-3.97 3.97A3.99 3.99 0 0 0 12 15.92a3.99 3.99 0 0 0 3.97-3.97A3.99 3.99 0 0 0 12 7.98zm7.1-3.7a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8z" />
                  </svg>
                </a>
                <a href="#" className="text-secondary link-light">
                  <svg
                    className="bi"
                    width="20"
                    height="20"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M19.7 3H4.3A1.3 1.3 0 0 0 3 4.3v15.4A1.3 1.3 0 0 0 4.3 21h15.4a1.3 1.3 0 0 0 1.3-1.3V4.3A1.3 1.3 0 0 0 19.7 3zM8.339 18.338H5.667v-8.59h2.672v8.59zM7.004 8.574a1.548 1.548 0 1 1 0-3.096 1.548 1.548 0 0 1 0 3.096zm11.335 9.764H15.67v-4.177c0-.996-.017-2.278-1.387-2.278-1.389 0-1.601 1.086-1.601 2.206v4.249h-2.667v-8.59h2.559v1.174h.037c.356-.675 1.227-1.387 2.526-1.387 2.703 0 3.203 1.779 3.203 4.092v4.711z" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="col-lg-3 col-md-6">
              <h5 className="text-white mb-3">Quick Links</h5>
              <ul className="list-unstyled">
                <li className="mb-2">
                  <a href="#" className="text-white-50 text-decoration-none">
                    About Us
                  </a>
                </li>
                <li className="mb-2">
                  <a href="#" className="text-white-50 text-decoration-none">
                    Academic Programs
                  </a>
                </li>
                <li className="mb-2">
                  <a href="#" className="text-white-50 text-decoration-none">
                    Admissions
                  </a>
                </li>
                <li className="mb-2">
                  <a href="#" className="text-white-50 text-decoration-none">
                    Campus Life
                  </a>
                </li>
                <li className="mb-2">
                  <a href="#" className="text-white-50 text-decoration-none">
                    Research
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-lg-3 col-md-6">
              <h5 className="text-white mb-3">Student Resources</h5>
              <ul className="list-unstyled">
                <li className="mb-2">
                  <a href="#" className="text-white-50 text-decoration-none">
                    Student Portal
                  </a>
                </li>
                <li className="mb-2">
                  <a href="#" className="text-white-50 text-decoration-none">
                    Result Management
                  </a>
                </li>
                <li className="mb-2">
                  <a href="#" className="text-white-50 text-decoration-none">
                    Library
                  </a>
                </li>
                <li className="mb-2">
                  <a href="#" className="text-white-50 text-decoration-none">
                    Career Services
                  </a>
                </li>
                <li className="mb-2">
                  <a href="#" className="text-white-50 text-decoration-none">
                    IT Help Desk
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-lg-3 col-md-6">
              <h5 className="text-white mb-3">Contact Us</h5>
              <address>
                <p className="mb-1">123 University Avenue</p>
                <p className="mb-1">Excellence City, EX 12345</p>
                <p className="mb-1">Phone: (123) 456-7890</p>
                <p className="mb-1">Email: info@excellence.edu</p>
              </address>
            </div>
          </div>

          <hr className="mt-4 mb-4 border-secondary" />

          <div className="row">
            <div className="col-md-6 mb-3 mb-md-0">
              <p className="mb-0 small">
                © 2025 Excellence University. All rights reserved.
              </p>
            </div>
            <div className="col-md-6 d-flex justify-content-md-end">
              <ul className="list-inline mb-0">
                <li className="list-inline-item">
                  <a
                    href="#"
                    className="text-white-50 text-decoration-none small"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li className="list-inline-item ms-3">
                  <a
                    href="#"
                    className="text-white-50 text-decoration-none small"
                  >
                    Terms of Service
                  </a>
                </li>
                <li className="list-inline-item ms-3">
                  <a
                    href="#"
                    className="text-white-50 text-decoration-none small"
                  >
                    Accessibility
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
});

export default Footer;
