using DoctorCare.Data;
using DoctorCare.Models;
using DoctorCare.Repositories.Implementations;
using Microsoft.Data.Sqlite;
using Microsoft.EntityFrameworkCore;

namespace DoctorCare.Tests.Database;

public class DoctorRepositoryTests
{
    [Fact]
    public async Task GetByIdAsync_ExistingDoctor_ReturnsDoctor()
    {
        // Arrange

        // 1. Create SQLite connection
        var connection = new SqliteConnection("Data Source=:memory:");
        await connection.OpenAsync();

        // 2. Configure DbContext
        var options = new DbContextOptionsBuilder<ApplicationDbContext>()
            .UseSqlite(connection)
            .Options;

        // 3. Create database context
        await using var db = new ApplicationDbContext(options);

        // 4. Create database tables
        await db.Database.EnsureCreatedAsync();

        // 5. Insert Specialty
        var specialty = new Specialty
        {
            Name = "Cardiology",
            Description = "Heart specialist"
        };

        db.Specialties.Add(specialty);
        await db.SaveChangesAsync();

        // 6. Insert Doctor
        var doctor = new Doctor
        {
            FullName = "Sakthi",
            Email = "sakthi@gmail.com",
            Phone = "9876543210",
            Qualification = "MBBS",
            ExperienceYears = 5,
            ConsultationFee = 500,
            SpecialtyId = specialty.Id
        };

        db.Doctors.Add(doctor);
        await db.SaveChangesAsync();

        // 7. Create repository
        var repository = new DoctorRepository(db);

        // Act

        // 8. Retrieve doctor
        var result = await repository.GetByIdAsync(doctor.Id);

        // Assert

        // 9. Verify result
        Assert.NotNull(result);
        Assert.Equal("Sakthi", result.FullName);
        Assert.Equal("Cardiology", result.Specialty?.Name);

        // 10. Close connection
        await connection.CloseAsync();
    }
}