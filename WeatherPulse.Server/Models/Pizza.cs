using System.ComponentModel.DataAnnotations;

namespace WeatherPulse.Server.Models;

/// <summary>
/// Represents a ContosoPizza menu item stored in the database.
/// </summary>
public sealed class Pizza
{
    public int Id { get; set; }

    [Required]
    [StringLength(100, MinimumLength = 2)]
    public string Name { get; set; } = string.Empty;

    public bool IsGlutenFree { get; set; }
}
