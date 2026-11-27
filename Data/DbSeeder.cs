using DoctorCare.Models;
using Microsoft.EntityFrameworkCore;

namespace DoctorCare.Data;

public static class DbSeeder
{
    public static async Task SeedAsync(ApplicationDbContext db)
    {
        if (!await db.Specialties.AnyAsync())
        {
            db.Specialties.AddRange(
                new Specialty { Name = "Cardiology", Description = "Heart and cardiovascular care" },
                new Specialty { Name = "Dermatology", Description = "Skin care" },
                new Specialty { Name = "General Medicine", Description = "Primary care" },
                new Specialty { Name = "Orthopedics", Description = "Bones and joints" });
            await db.SaveChangesAsync();
        }
    }
}
