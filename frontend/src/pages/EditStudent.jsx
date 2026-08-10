import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const EditStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: "",
    rollNumber: "",
  });

  useEffect(() => {
    if (!id) {
      alert("Invalid student ID");
      navigate("/students");
      return;
    }

    axios
      .get(`http://localhost:5000/api/students/${id}`)
      .then((res) => {
        if (res.data) {
          setStudent(res.data);
        } else {
          alert("Student data not found.");
        }
      })
      .catch((err) => {
        console.error("Error fetching student data:", err);
        alert("Student not found");
      });
  }, [id, navigate]);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .put(`http://localhost:5000/api/students/${id}`, student)
      .then(() => {
        alert("Student updated successfully!");
        navigate("/students");
      })
      .catch((err) => {
        console.error("Error updating student:", err);
        alert("Update failed.");
      });
  };

  return (
    <div className="container mt-4">
      <h2>Edit Student</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            name="name"
            value={student.name}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            value={student.email}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="course">Course</label>
          <input
            id="course"
            type="text"
            name="course"
            value={student.course}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="rollNumber">Roll Number</label>
          <input
            id="rollNumber"
            type="text"
            name="rollNumber"
            value={student.rollNumber}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <button type="submit" className="btn btn-success">
          Update Student
        </button>
      </form>
    </div>
  );
};

export default EditStudent;
