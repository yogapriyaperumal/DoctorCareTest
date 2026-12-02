using System.ComponentModel.DataAnnotations;
using DoctorCare.DTOs.Doctor;

namespace DoctorCare.Tests.DTOs;

public class DoctorCreateRequestTests
{
    [Fact]
    public void ValidDoctorRequest_ReturnsTrue()
    {
        // Arrange
        var request = new DoctorCreateRequest
        {
            FullName = "Sakthi",
            Email = "sakthi@gmail.com",
            Phone = "9876543210",
            Qualification = "MBBS",
            ExperienceYears = 5,
            ConsultationFee = 500,
            SpecialtyId = 1
        };

        var context = new ValidationContext(request);
        var results = new List<ValidationResult>();

        // Act
        bool isValid = Validator.TryValidateObject(
            request, context, results, validateAllProperties: true);

        // Assert
        Assert.True(isValid);
        Assert.Empty(results);
    }

    [Fact]
    public void InvalidEmail_ReturnsFalse()
    {
        // Arrange
        var request = new DoctorCreateRequest
        {
            FullName = "Sakthi",
            Email = "invalid-email",
            Qualification = "MBBS",
            ExperienceYears = 5,
            ConsultationFee = 500,
            SpecialtyId = 1
        };

        var context = new ValidationContext(request);
        var results = new List<ValidationResult>();

        // Act
        bool isValid = Validator.TryValidateObject(
            request, context, results, validateAllProperties: true);

        // Assert
        Assert.False(isValid);
        Assert.NotEmpty(results);
    }

    [Fact]
    public void ExperienceAbove70_ReturnsFalse()
    {
        // Arrange
        var request = new DoctorCreateRequest
        {
            FullName = "Sakthi",
            Email = "sakthi@gmail.com",
            Qualification = "MBBS",
            ExperienceYears = 75,
            ConsultationFee = 500,
            SpecialtyId = 1
        };

        var context = new ValidationContext(request);
        var results = new List<ValidationResult>();

        // Act
        bool isValid = Validator.TryValidateObject(
            request, context, results, validateAllProperties: true);

        // Assert
        Assert.False(isValid);
    }
}