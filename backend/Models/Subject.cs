namespace StudentResultAPI.Models
{
    public class Subject
    {
        public int SubjectID { get; set; }
        public string? SubjectName { get; set; }

        public ICollection<Result> Results { get; set; }
    }
}
