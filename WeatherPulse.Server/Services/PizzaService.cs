using Microsoft.EntityFrameworkCore;
using WeatherPulse.Server.Data;
using WeatherPulse.Server.Models;

namespace WeatherPulse.Server.Services;

/// <summary>
/// Entity Framework Core implementation of <see cref="IPizzaService"/>.
/// </summary>
public sealed class PizzaService : IPizzaService
{
    private readonly AppDbContext _dbContext;

    public PizzaService(AppDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<List<Pizza>> GetAllAsync(CancellationToken cancellationToken = default) =>
        await _dbContext.Pizzas
            .AsNoTracking()
            .OrderBy(p => p.Id)
            .ToListAsync(cancellationToken);

    public async Task<Pizza?> GetByIdAsync(int id, CancellationToken cancellationToken = default) =>
        await _dbContext.Pizzas
            .AsNoTracking()
            .FirstOrDefaultAsync(p => p.Id == id, cancellationToken);

    public async Task<Pizza> AddAsync(Pizza pizza, CancellationToken cancellationToken = default)
    {
        _dbContext.Pizzas.Add(pizza);
        await _dbContext.SaveChangesAsync(cancellationToken);
        return pizza;
    }

    public async Task<bool> UpdateAsync(Pizza pizza, CancellationToken cancellationToken = default)
    {
        var existing = await _dbContext.Pizzas.FindAsync([pizza.Id], cancellationToken);
        if (existing is null)
        {
            return false;
        }

        existing.Name = pizza.Name;
        existing.IsGlutenFree = pizza.IsGlutenFree;
        await _dbContext.SaveChangesAsync(cancellationToken);
        return true;
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken cancellationToken = default)
    {
        var existing = await _dbContext.Pizzas.FindAsync([id], cancellationToken);
        if (existing is null)
        {
            return false;
        }

        _dbContext.Pizzas.Remove(existing);
        await _dbContext.SaveChangesAsync(cancellationToken);
        return true;
    }
}
