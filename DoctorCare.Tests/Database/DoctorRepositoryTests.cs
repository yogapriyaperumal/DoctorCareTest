[Fact]
public async Task GetAllAsync_FiltersDoctorsCorrectly()
{
    // Arrange

    var connection = new SqliteConnection("Data Source=:memory:");
    await connection.OpenAsync();

    var options = new DbContextOptionsBuilder<ApplicationDbContext>()
        .UseSqlite(connection)
        .Options;

    await using var db = new ApplicationDbContext(options);

    await db.Database.EnsureCreatedAsync();

    // Create specialties
    var cardiology = new Specialty { Name = "Cardiology" };
    var neurology = new Specialty { Name = "Neurology" };

    db.Specialties.AddRange(cardiology, neurology);
    await db.SaveChangesAsync();

    // Create doctors
    var doctors = new List<Doctor>
    {
        new Doctor
        {
            FullName = "Arun",
            Email = "arun@gmail.com",
            Qualification = "MBBS",
            ExperienceYears = 5,
            ConsultationFee = 500,
            SpecialtyId = cardiology.Id,
            IsActive = true
        },
        new Doctor
        {
            FullName = "Bala",
            Email = "bala@gmail.com",
            Qualification = "MBBS",
            ExperienceYears = 3,
            ConsultationFee = 400,
            SpecialtyId = cardiology.Id,
            IsActive = false
        },
        new Doctor
        {
            FullName = "Chitra",
            Email = "chitra@gmail.com",
            Qualification = "MD",
            ExperienceYears = 8,
            ConsultationFee = 700,
            SpecialtyId = neurology.Id,
            IsActive = true
        }
    };

    db.Doctors.AddRange(doctors);
    await db.SaveChangesAsync();

    var repository = new DoctorRepository(db);

    // Act
    var result = await repository.GetAllAsync(
        specialtyId: cardiology.Id,
        activeOnly: true);

    // Assert
    Assert.Single(result);
    Assert.Equal("Arun", result[0].FullName);
    Assert.Equal("Cardiology", result[0].Specialty?.Name);
}