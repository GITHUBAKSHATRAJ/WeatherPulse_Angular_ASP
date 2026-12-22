using WeatherPulse.Server.Models;

namespace WeatherPulse.Server.Services;

/// <summary>
/// Defines CRUD operations for ContosoPizza menu items backed by EF Core.
/// </summary>
public interface IPizzaService
{
    Task<List<Pizza>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<Pizza?> GetByIdAsync(int id, CancellationToken cancellationToken = default);
    Task<Pizza> AddAsync(Pizza pizza, CancellationToken cancellationToken = default);
    Task<bool> UpdateAsync(Pizza pizza, CancellationToken cancellationToken = default);
    Task<bool> DeleteAsync(int id, CancellationToken cancellationToken = default);
}
