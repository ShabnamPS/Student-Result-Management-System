import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const AdminLogin = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showError, setShowError] = useState(false);

  // Create floating particles effect
  useEffect(() => {
    const createParticles = () => {
      const particles = [];
      for (let i = 0; i < 50; i++) {
        particles.push({
          id: i,
          left: Math.random() * 100,
          delay: Math.random() * 6,
          duration: Math.random() * 3 + 3,
        });
      }
      return particles;
    };

    const particles = createParticles();

    // Matrix rain characters
    const matrixChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()".split(
      ""
    );
    const matrixElements = [];
    for (let i = 0; i < 30; i++) {
      matrixElements.push({
        id: i,
        char: matrixChars[Math.floor(Math.random() * matrixChars.length)],
        left: Math.random() * 100,
        delay: Math.random() * 3,
        duration: Math.random() * 2 + 2,
      });
    }

    // Store in component state if needed for cleanup
  }, []);
  const handleLogin = async () => {
    try {
      const response = await api.post("/api/Auth/adminlogin", {
        username,
        password,
      });

      console.log("Admin Login Response:", response.data);

      // ✅ The backend returns: { message: "Login successful" }
      if (response.data.message === "Login successful") {
        localStorage.setItem("adminUsername", username);
        localStorage.setItem("isAdminLoggedIn", "true");

        navigate("/admin-dashboard");
      } else {
        setShowError(true);
        setTimeout(() => setShowError(false), 3000);
      }
    } catch (err) {
      console.error("Admin Login Error:", err);
      setShowError(true);
      setTimeout(() => setShowError(false), 3000);
    }
  };

  return (
    <>
      <style jsx>{`
        @import url("https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&display=swap");

        .admin-body {
          font-family: "Orbitron", monospace;
          background: linear-gradient(
            135deg,
            #0c0c0c 0%,
            #1a1a2e 50%,
            #16213e 100%
          );
          min-height: 100vh;
          overflow: hidden;
          position: relative;
        }

        .particles {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          z-index: 1;
          pointer-events: none;
        }

        .particle {
          position: absolute;
          width: 2px;
          height: 2px;
          background: #00ffff;
          border-radius: 50%;
          animation: float 6s infinite linear;
          opacity: 0.7;
        }

        @keyframes float {
          0% {
            transform: translateY(100vh) translateX(0px);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100px) translateX(100px);
            opacity: 0;
          }
        }

        .glitch {
          position: relative;
          color: #00ffff;
          font-size: 2.5rem;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 3px;
          animation: glitch 2s infinite;
        }

        @keyframes glitch {
          0%,
          100% {
            transform: translate(0);
          }
          20% {
            transform: translate(-2px, 2px);
          }
          40% {
            transform: translate(-2px, -2px);
          }
          60% {
            transform: translate(2px, 2px);
          }
          80% {
            transform: translate(2px, -2px);
          }
        }

        .glitch::before,
        .glitch::after {
          content: attr(data-text);
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }

        .glitch::before {
          animation: glitch-1 0.5s infinite;
          color: #ff0040;
          z-index: -1;
        }

        .glitch::after {
          animation: glitch-2 0.5s infinite;
          color: #00ff40;
          z-index: -2;
        }

        @keyframes glitch-1 {
          0%,
          100% {
            transform: translate(0);
          }
          20% {
            transform: translate(-2px, 2px);
          }
          40% {
            transform: translate(-2px, -2px);
          }
          60% {
            transform: translate(2px, 2px);
          }
          80% {
            transform: translate(2px, -2px);
          }
        }

        @keyframes glitch-2 {
          0%,
          100% {
            transform: translate(0);
          }
          20% {
            transform: translate(2px, -2px);
          }
          40% {
            transform: translate(2px, 2px);
          }
          60% {
            transform: translate(-2px, -2px);
          }
          80% {
            transform: translate(-2px, 2px);
          }
        }

        .login-container {
          position: relative;
          z-index: 10;
          backdrop-filter: blur(20px);
          background: rgba(0, 0, 0, 0.8) !important;
          border: 1px solid rgba(0, 255, 255, 0.3) !important;
          box-shadow: 0 0 50px rgba(0, 255, 255, 0.2),
            inset 0 0 20px rgba(0, 255, 255, 0.1) !important;
          animation: pulse-glow 3s infinite alternate;
        }

        @keyframes pulse-glow {
          0% {
            box-shadow: 0 0 50px rgba(0, 255, 255, 0.2),
              inset 0 0 20px rgba(0, 255, 255, 0.1);
          }
          100% {
            box-shadow: 0 0 80px rgba(0, 255, 255, 0.4),
              inset 0 0 30px rgba(0, 255, 255, 0.2);
          }
        }

        .cyber-input {
          background: rgba(0, 0, 0, 0.7) !important;
          border: 1px solid rgba(0, 255, 255, 0.5) !important;
          color: #00ffff !important;
          font-family: "Orbitron", monospace !important;
          transition: all 0.3s ease;
        }

        .cyber-input:focus {
          background: rgba(0, 0, 0, 0.9) !important;
          border-color: #00ffff !important;
          box-shadow: 0 0 20px rgba(0, 255, 255, 0.5) !important;
          color: #ffffff !important;
        }

        .cyber-input::placeholder {
          color: rgba(0, 255, 255, 0.6) !important;
        }

        .cyber-label {
          color: #00ffff !important;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          font-family: "Orbitron", monospace;
        }

        .btn-cyber {
          background: linear-gradient(45deg, #001122, #003366) !important;
          border: 2px solid #00ffff !important;
          color: #00ffff !important;
          font-family: "Orbitron", monospace;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 2px;
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .btn-cyber::before {
          content: "";
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(0, 255, 255, 0.4),
            transparent
          );
          transition: left 0.5s;
        }

        .btn-cyber:hover::before {
          left: 100%;
        }

        .btn-cyber:hover {
          color: #ffffff !important;
          box-shadow: 0 0 30px rgba(0, 255, 255, 0.8);
          transform: translateY(-2px);
        }

        .scanner-line {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg, transparent, #00ffff, transparent);
          animation: scan 2s infinite;
        }

        @keyframes scan {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(400px);
          }
        }

        .access-denied {
          color: #ff0040 !important;
          font-weight: 700;
          animation: blink 0.5s infinite;
          font-family: "Orbitron", monospace;
        }

        @keyframes blink {
          0%,
          50% {
            opacity: 1;
          }
          51%,
          100% {
            opacity: 0;
          }
        }

        .matrix-rain {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 2;
        }

        .matrix-char {
          position: absolute;
          color: #00ff41;
          font-family: "Courier New", monospace;
          font-size: 14px;
          animation: matrix-fall 3s infinite linear;
          opacity: 0.8;
        }

        @keyframes matrix-fall {
          0% {
            transform: translateY(-100px);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh);
            opacity: 0;
          }
        }

        @keyframes shake {
          0%,
          100% {
            transform: translateX(0);
          }
          25% {
            transform: translateX(-10px);
          }
          75% {
            transform: translateX(10px);
          }
        }

        .shake {
          animation: shake 0.5s;
        }
      `}</style>

      <div className="admin-body">
        {/* Matrix Rain Background */}
        <div className="matrix-rain">
          {Array.from({ length: 30 }, (_, i) => (
            <div
              key={i}
              className="matrix-char"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${Math.random() * 2 + 2}s`,
              }}
            >
              {
                "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()"[
                  Math.floor(Math.random() * 41)
                ]
              }
            </div>
          ))}
        </div>

        {/* Floating Particles */}
        <div className="particles">
          {Array.from({ length: 50 }, (_, i) => (
            <div
              key={i}
              className="particle"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 6}s`,
                animationDuration: `${Math.random() * 3 + 3}s`,
              }}
            />
          ))}
        </div>

        <div className="container-fluid d-flex align-items-center justify-content-center min-vh-100">
          <div
            className="login-container p-5 rounded-4 shadow-lg"
            style={{ width: "400px", maxWidth: "90vw" }}
          >
            {/* Scanner Line */}
            <div className="scanner-line"></div>

            {/* Header */}
            <div className="text-center mb-4">
              <h1 className="glitch" data-text="ADMIN PORTAL">
                ADMIN PORTAL
              </h1>
              <p
                className="mb-0"
                style={{ color: "#00ffff", fontSize: "0.9rem" }}
              >
                <i className="fas fa-lock me-2"></i>RESTRICTED ACCESS
              </p>
            </div>

            {/* Login Form */}
            <div>
              <div className="mb-4">
                <label htmlFor="username" className="form-label cyber-label">
                  <i className="fas fa-user me-2"></i>USERNAME
                </label>
                <input
                  type="text"
                  className="form-control cyber-input rounded-3"
                  id="username"
                  placeholder="Enter username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>

              <div className="mb-4">
                <label htmlFor="password" className="form-label cyber-label">
                  <i className="fas fa-key me-2"></i>PASSWORD
                </label>
                <input
                  type="password"
                  className="form-control cyber-input rounded-3"
                  id="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              {/* Error Message */}
              {showError && (
                <div className="access-denied mb-3 text-center">
                  <i className="fas fa-exclamation-triangle me-2"></i>ACCESS
                  DENIED
                </div>
              )}

              <button
                onClick={handleLogin}
                className="btn btn-cyber w-100 py-3 rounded-3"
              >
                <i className="fas fa-sign-in-alt me-2"></i>INITIALIZE ACCESS
              </button>
            </div>

            {/* Status Indicators */}
            <div className="text-center mt-4">
              <small style={{ color: "rgba(0, 255, 255, 0.6)" }}>
                <i className="fas fa-shield-alt me-1"></i>SECURE CONNECTION
                ESTABLISHED
              </small>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminLogin;
