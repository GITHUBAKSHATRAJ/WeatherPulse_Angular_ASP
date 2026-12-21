using Microsoft.AspNetCore.Mvc;
using WeatherPulse.Server.Models;
using WeatherPulse.Server.Services;

namespace WeatherPulse.Server.Controllers;

[ApiController]
[Route("[controller]")]
public sealed class WeatherForecastController : ControllerBase
{
    private readonly IWeatherForecastService _forecastService;
    private readonly ILogger<WeatherForecastController> _logger;

    public WeatherForecastController(
        IWeatherForecastService forecastService,
        ILogger<WeatherForecastController> logger)
    {
        _forecastService = forecastService;
        _logger = logger;
    }

    [HttpGet(Name = "GetWeatherForecast")]
    [ProducesResponseType(typeof(IEnumerable<WeatherForecast>), StatusCodes.Status200OK)]
    public ActionResult<IEnumerable<WeatherForecast>> Get([FromQuery] int days = 7)
    {
        _logger.LogInformation("Fetching {Days}-day weather forecast", days);
        var forecasts = _forecastService.GetForecasts(days);
        return Ok(forecasts);
    }
}
