using Microsoft.EntityFrameworkCore;
using StudentResultAPI.Models;

namespace StudentResultAPI.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Student> Students { get; set; }
        public DbSet<Result> Results { get; set; }

        public DbSet<Subject> Subjects { get; set; }

        public DbSet<Admin> Admins { get; set; }





        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Student>()
                .HasIndex(s => s.Username).IsUnique();
            modelBuilder.Entity<Student>()
                .HasIndex(s => s.Email).IsUnique();
            modelBuilder.Entity<Student>()
                .HasIndex(s => s.EnrollmentNumber).IsUnique();
        }
    }
}
