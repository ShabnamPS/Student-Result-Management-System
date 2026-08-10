namespace StudentResultAPI.Models
{
    public class Result
    {
        public int ResultID { get; set; } // Primary Key, auto-increment
        public string ? EnrollmentNumber { get; set; }
        public int SubjectID { get; set; }
        public int Marks { get; set; }

        public Subject ? Subject { get; set; }

        public string?  Program { get; set; }
        public string ? Grade { get; set; }


    }
}
