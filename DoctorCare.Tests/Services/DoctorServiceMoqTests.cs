using DoctorCare.Models;
using DoctorCare.Repositories.Interfaces;
using DoctorCare.Services.Implementations;
using Moq;

namespace DoctorCare.Tests.Services;

public class DoctorServiceMoqTests
{
    [Fact]
    public async Task GetByIdAsync_ExistingDoctor_ReturnsDoctorDetails()
    {
        // Arrange

        // 1. Create sample doctor
        var doctor = new Doctor
        {
            Id = 1,
            FullName = "Sakthi",
            Email = "sakthi@gmail.com",
            Phone = "9876543210",
            Qualification = "MBBS",
            ExperienceYears = 5,
            ConsultationFee = 500,
            IsActive = true,
            SpecialtyId = 1,
            Specialty = new Specialty
            {
                Name = "Cardiology"
            }
        };

        // 2. Create mock repository
        var mockRepo = new Mock<IDoctorRepository>();

        // 3. Configure repository response
        mockRepo
            .Setup(repo => repo.GetByIdAsync(1))
            .ReturnsAsync(doctor);

        // 4. Create service
        var service = new DoctorService(mockRepo.Object);

        // Act
        var result = await service.GetByIdAsync(1);

        // Assert
        Assert.NotNull(result);
        Assert.Equal(1, result.Id);
        Assert.Equal("Sakthi", result.FullName);
        Assert.Equal("Cardiology", result.SpecialtyName);

        // Verify
        mockRepo.Verify(
            repo => repo.GetByIdAsync(1),
            Times.Once);
    }
}