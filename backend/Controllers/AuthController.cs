using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using StudentResultAPI.Data;
using StudentResultAPI.Models;
using System;
using System.Data;
using System.Linq;

namespace StudentResultAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IConfiguration _configuration;

        public AuthController(AppDbContext context, IConfiguration configuration)
        {
            _context = context;
            _configuration = configuration;
        }

        [HttpPost("login")]
        public IActionResult Login([FromBody] LoginRequest request)
        {
            var student = _context.Students
                .FirstOrDefault(s => s.Username == request.Username && s.Password == request.Password);

            if (student == null)
            {
                return Unauthorized(new { success = false, message = "Invalid credentials." });
            }

            return Ok(new
            {
                success = true,
                message = "Login successful",
                enrollmentNumber = student.EnrollmentNumber,
                username = student.Username,
                firstname = student.FirstName,
                lastname = student.LastName,
                dob = student.DateOfBirth,
                mobileNumber = student.MobileNumber,
                gender = student.Gender,
                address = student.Address,
                pincode = student.Pincode,
                email = student.Email,
                program= student.Program
            });
        }
        [HttpPost("signup")]
        public IActionResult RegisterUser([FromBody] Student model)
        {
            if (!ModelState.IsValid)
                return BadRequest(new { message = "Invalid input data." });

            try
            {
                var connectionString = _configuration.GetConnectionString("DefaultConnection");

                using (SqlConnection conn = new SqlConnection(connectionString))
                {
                    SqlCommand cmd = new SqlCommand("sp_RegisterStudent", conn);
                    cmd.CommandType = CommandType.StoredProcedure;

                    cmd.Parameters.AddWithValue("@FirstName", model.FirstName);
                    cmd.Parameters.AddWithValue("@LastName", model.LastName);
                    cmd.Parameters.AddWithValue("@Email", model.Email);
                    cmd.Parameters.AddWithValue("@Username", model.Username);
                    cmd.Parameters.AddWithValue("@Password", model.Password);
                    cmd.Parameters.AddWithValue("@DateOfBirth", Convert.ToDateTime(model.DateOfBirth));
                    cmd.Parameters.AddWithValue("@EnrollmentNumber", model.EnrollmentNumber);
                    cmd.Parameters.AddWithValue("@Program", model.Program);
                    cmd.Parameters.AddWithValue("@Gender", model.Gender);
                    cmd.Parameters.AddWithValue("@Address", model.Address);
                    cmd.Parameters.AddWithValue("@Pincode", model.Pincode);
                    cmd.Parameters.AddWithValue("@MobileNumber", model.MobileNumber);

                    conn.Open();

                    SqlDataReader reader = cmd.ExecuteReader();

                    if (reader.Read())
                    {
                        int success = Convert.ToInt32(reader["Success"]);
                        string message = reader["Message"].ToString();

                        conn.Close();

                        if (success == 1)
                            return Ok(new { message });

                        return BadRequest(new { message });
                    }

                    conn.Close();
                    return StatusCode(500, new { message = "Unknown error occurred." });
                }
            }
            catch (Exception ex)
            {
                return StatusCode(500, new { message = ex.Message });
            }
        }
        [HttpGet("student/username/{username}")]
        public IActionResult GetStudentByUsername(string username)
        {
            var student = _context.Students.FirstOrDefault(s => s.Username == username);

            if (student == null)
            {
                return NotFound(new { success = false, message = "Student not found." });
            }

            return Ok(new
            {
                enrollmentNumber = student.EnrollmentNumber,
                username = student.Username,
                firstname = student.FirstName,
                lastname = student.LastName,
                dob = student.DateOfBirth,
                mobileNumber = student.MobileNumber,
                gender = student.Gender,
                address = student.Address,
                pincode = student.Pincode,
                email = student.Email,
                program = student.Program
            });
        }
        [HttpGet("students/by-program/{programName}")]
        public IActionResult GetStudentsByProgram(string programName)
        {
            var students = _context.Students
                .Where(s => s.Program == programName)
                .Select(s => new
                { 
                    enrollmentNumber = s.EnrollmentNumber,
                    firstName = s.FirstName,
                    lastName = s.LastName,
                    dob = s.DateOfBirth,
                    email = s.Email,
                    username = s.Username,
                    gender = s.Gender,
                    mobile = s.MobileNumber,
                    program=s.Program
                })
                .ToList();

            if (students == null || students.Count == 0)
            {
                return NotFound(new { success = false, message = "No students found for the selected program." });
            }

            return Ok(new
            {
                success = true,
                data = students
            });
        }
        [HttpPost("save-result")]
        public async Task<IActionResult> SaveResult([FromBody] Result result)
        {
            if (result == null)
                return BadRequest("Invalid result data");

            try
            {
               
                var subject = await _context.Subjects
                                            .FirstOrDefaultAsync(s => s.SubjectID == result.SubjectID);

                if (subject == null)
                    return BadRequest("Subject not found for the given SubjectID.");

                _context.Results.Add(result);
                await _context.SaveChangesAsync();

                return Ok(new { message = "Result saved successfully" });
            }
            catch (Exception ex)
            {
                var errorMessage = ex.InnerException?.Message ?? ex.Message;
                return StatusCode(500, new { error = errorMessage });
            }
        }

        [HttpPost("adminlogin")]  
        public async Task<IActionResult> AdminLogin([FromBody] Admin admin)
        {
            if (admin == null || string.IsNullOrEmpty(admin.Username) || string.IsNullOrEmpty(admin.Password))
                return BadRequest("Invalid login data");

            var existingAdmin = await _context.Admins
                .FirstOrDefaultAsync(a => a.Username == admin.Username && a.Password == admin.Password);

            if (existingAdmin == null)
                return Unauthorized(new { message = "Invalid credentials" });

            return Ok(new { message = "Login successful" });
        }


        [HttpPost("check-result")]
        public IActionResult CheckResult([FromBody] ResultCheckDto input)
        {
            var student = _context.Students
                .FirstOrDefault(s => s.EnrollmentNumber == input.EnrollmentNumber && s.DateOfBirth == input.DateOfBirth);

            if (student == null)
                return NotFound("No student found with given credentials");

            var results = _context.Results
                .Where(r => r.EnrollmentNumber == input.EnrollmentNumber)
                .Join(
                    _context.Subjects,
                    result => result.SubjectID,
                    subject => subject.SubjectID,
                    (result, subject) => new { result, subject }
                )
                .Select(rs => new ResultWithDetailsDto
                {
                    ResultID = rs.result.ResultID,
                    EnrollmentNumber = rs.result.EnrollmentNumber,
                    SubjectName = rs.subject.SubjectName,
                    Marks = rs.result.Marks,
                    Grade = rs.result.Grade,
                    StudentFullName = student.FirstName + " " + student.LastName,
                    Program = student.Program
                })
                .ToList();

            return Ok(results);
        }


        public class LoginRequest
        {
            public string? Username { get; set; }
            public string? Password { get; set; }
        }
    }
}
