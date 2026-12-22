using AngularWithASP.Server.Models;
using Microsoft.EntityFrameworkCore;
namespace AngularWithASP.Server.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<City> Cities => Set<City>();
    public DbSet<Forecast> Forecasts => Set<Forecast>();

    protected override void OnModelCreating(ModelBuilder b)
    {
        b.Entity<City>().HasData(new City { Id = 1, Name = "Delhi" }, new City { Id = 2, Name = "Mumbai" });
        b.Entity<Forecast>().HasData(
            new Forecast { Id = 1, CityId = 1, Date = new DateOnly(2026, 12, 22), TemperatureC = 18, Summary = "Foggy" },
            new Forecast { Id = 2, CityId = 2, Date = new DateOnly(2026, 12, 22), TemperatureC = 29, Summary = "Sunny" });
    }
}
