using System.ComponentModel.DataAnnotations;
namespace AngularWithASP.Server.Models;

public class City
{
    public int Id { get; set; }
    [Required, StringLength(60)] public string Name { get; set; } = "";
    public List<Forecast> Forecasts { get; set; } = new();
}

public class Forecast
{
    public int Id { get; set; }
    public DateOnly Date { get; set; }
    [Range(-60, 60)] public int TemperatureC { get; set; }
    [Required, StringLength(100)] public string Summary { get; set; } = "";
    [Range(1, int.MaxValue)] public int CityId { get; set; }
    public City? City { get; set; }
}
