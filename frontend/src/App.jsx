import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

// Pages
import EditStudent from "./pages/EditStudent";
import ViewResults from "./pages/ViewResults";
import AdminDashboard from "./pages/AdminDashboard";
import StudentDashboard from "./pages/StudentDashboard";
import StudentList from "./pages/StudentList";
import AddStudent from "./pages/AddStudent";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Signup from "./pages/Signup";
import CheckResult from "./pages/CheckResult";
import AddResult from "./pages/AddResult";
import AdminLogin from "./pages/AdminLogin";
import AcademicCalendar from "./pages/AcademicCalendar";
import CourseCatalog from "./pages/CourseCatalog";
import StudentServices from "./pages/StudentServices";
import ContactSupport from "./pages/ContactSupport";
import AboutSRMS from "./pages/AboutSRMS";
// Components
import Navbar from "./components/NavBar";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState("");
  const [userId, setUserId] = useState(null);
  const [enrollment, setEnrollment] = useState("");

  const handleLogin = (authenticated, role, id) => {
    setIsAuthenticated(authenticated);
    setUserRole(role);
    setUserId(id);
  };

  const handleSignin = (enrollmentNumber) => {
    setEnrollment(enrollmentNumber);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole("");
    setUserId(null);
  };

  return (
    <Router>
      <div>
        {isAuthenticated && <Navbar role={userRole} onLogout={handleLogout} />}
        <div className="">
          <Routes>
            {/* Home is now the default screen */}
            <Route path="/" element={<Home />} />

            <Route path="/home" element={<Home />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/student" element={<StudentDashboard />} />

            <Route path="/login" element={<Login />} />

            {/* Admin Routes */}
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route path="/add-result" element={<AddResult />} />
            <Route path="/admin-login" element={<AdminLogin />} />

            <Route
              path="/students"
              element={
                isAuthenticated && userRole === "Admin" ? (
                  <StudentList />
                ) : (
                  <Navigate to="/login" />
                )
              }
            />
            <Route
              path="/students/add"
              element={
                isAuthenticated && userRole === "Admin" ? (
                  <AddStudent />
                ) : (
                  <Navigate to="/login" />
                )
              }
            />
            <Route
              path="/students/edit/:id"
              element={
                isAuthenticated && userRole === "Admin" ? (
                  <EditStudent />
                ) : (
                  <Navigate to="/login" />
                )
              }
            />
            <Route
              path="/results/add"
              element={
                isAuthenticated && userRole === "Admin" ? (
                  <AddResult />
                ) : (
                  <Navigate to="/login" />
                )
              }
            />
            <Route
              path="/results"
              element={
                isAuthenticated && userRole === "Admin" ? (
                  <ViewResults />
                ) : (
                  <Navigate to="/login" />
                )
              }
            />

            {/* Student Routes */}

            {/* Fallback Route: redirect unknown routes to Home */}

            <Route path="/check-result" element={<CheckResult />} />

           <Route path="/academic-calendar" element={<AcademicCalendar />} />
           <Route path="/course-catalog" element={<CourseCatalog />} />
           <Route path="/student-services" element={<StudentServices />} />
            <Route path="/contact-support" element={<ContactSupport />} />
            <Route path="/about-srms" element={<AboutSRMS />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
