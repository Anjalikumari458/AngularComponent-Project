using AngularWithASP.Server.Data;
using AngularWithASP.Server.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
namespace AngularWithASP.Server.Controllers;

[ApiController, Route("api/cities")]
public class CitiesController(AppDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> Get() => Ok(await db.Cities.OrderBy(c => c.Name)
        .Select(c => new { c.Id, c.Name, Count = c.Forecasts.Count }).ToListAsync());

    [HttpPost]
    public async Task<IActionResult> Add(City input)
    {
        var city = new City { Name = input.Name.Trim() };
        db.Cities.Add(city);
        await db.SaveChangesAsync();
        return Ok(new { city.Id, city.Name, Count = 0 });
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id) =>
        await db.Cities.Where(c => c.Id == id).ExecuteDeleteAsync() == 0 ? NotFound() : NoContent();
}

[ApiController, Route("api/forecasts")]
public class ForecastsController(AppDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> Get() => Ok(await db.Forecasts.OrderByDescending(f => f.Date)
        .Select(f => new { f.Id, f.Date, f.TemperatureC, f.Summary, f.CityId, CityName = f.City!.Name })
        .ToListAsync());

    [HttpPost]
    public async Task<IActionResult> Add(Forecast f)
    {
        if (!await db.Cities.AnyAsync(c => c.Id == f.CityId)) return BadRequest("City not found");
        f.Id = 0;
        f.City = null;
        db.Forecasts.Add(f);
        await db.SaveChangesAsync();
        return Ok(new { f.Id });
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id) =>
        await db.Forecasts.Where(f => f.Id == id).ExecuteDeleteAsync() == 0 ? NotFound() : NoContent();
}
