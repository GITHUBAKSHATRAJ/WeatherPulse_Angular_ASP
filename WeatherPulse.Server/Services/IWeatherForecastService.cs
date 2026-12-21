using WeatherPulse.Server.Models;

namespace WeatherPulse.Server.Services;

/// <summary>
/// Provides weather forecast data for the application.
/// </summary>
public interface IWeatherForecastService
{
    IEnumerable<WeatherForecast> GetForecasts(int days = 7);
}
