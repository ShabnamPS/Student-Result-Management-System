using System;
using System.ComponentModel.DataAnnotations;

namespace StudentResultAPI.Models
{
    public class Student
    {
        [Key]
        public int UserId { get; set; }

        public string? FirstName { get; set; }
        public string? LastName { get; set; }
        public string? Email { get; set; }
        public string? Username { get; set; }
        public string? Password { get; set; }
        public DateTime DateOfBirth { get; set; }
        public string? EnrollmentNumber { get; set; }
        public string? Gender { get; set; }
        public string? Program { get; set; }
        public string? Address { get; set; }
        public string? Pincode { get; set; }
        public string? MobileNumber { get; set; }
        public DateTime? CreatedAt { get; set; }
        public DateTime? LastLogin { get; set; }
    }
}
