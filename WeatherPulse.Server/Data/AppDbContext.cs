using Microsoft.EntityFrameworkCore;
using WeatherPulse.Server.Models;

namespace WeatherPulse.Server.Data;

/// <summary>
/// Entity Framework Core database context for WeatherPulse & ContosoPizza.
/// </summary>
public sealed class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options)
    {
    }

    public DbSet<Pizza> Pizzas => Set<Pizza>();
}
