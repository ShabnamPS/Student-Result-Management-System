namespace StudentResultAPI.Models
{
    public class ResultWithDetailsDto
    {
        public int ResultID { get; set; }
        public string ? EnrollmentNumber { get; set; }
        public string ? StudentFullName { get; set; }

        public string? Program { get; set; }
        public string   ? SubjectName { get; set; }
        public int Marks { get; set; }
        public string  ? Grade { get; set; }
    }

}
