using WeatherPulse.Server.Models;

namespace WeatherPulse.Server.Services;

/// <summary>
/// Generates multi-day weather forecast entries.
/// </summary>
public sealed class WeatherForecastService : IWeatherForecastService
{
    private static readonly string[] Summaries =
    [
        "Freezing", "Bracing", "Chilly", "Cool", "Mild",
        "Warm", "Balmy", "Hot", "Sweltering", "Scorching"
    ];

    public IEnumerable<WeatherForecast> GetForecasts(int days = 7)
    {
        if (days <= 0)
        {
            return [];
        }

        return Enumerable.Range(1, days)
            .Select(index => new WeatherForecast
            {
                Date = DateOnly.FromDateTime(DateTime.Now.AddDays(index)),
                TemperatureC = Random.Shared.Next(-20, 55),
                Summary = Summaries[Random.Shared.Next(Summaries.Length)]
            })
            .ToArray();
    }
}
