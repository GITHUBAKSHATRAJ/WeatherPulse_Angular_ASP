using Microsoft.AspNetCore.Mvc;
using WeatherPulse.Server.Models;
using WeatherPulse.Server.Services;

namespace WeatherPulse.Server.Controllers;

[ApiController]
[Route("[controller]")]
public sealed class PizzaController : ControllerBase
{
    private readonly IPizzaService _pizzaService;

    public PizzaController(IPizzaService pizzaService)
    {
        _pizzaService = pizzaService;
    }

    [HttpGet]
    [ProducesResponseType(typeof(List<Pizza>), StatusCodes.Status200OK)]
    public async Task<ActionResult<List<Pizza>>> GetAll(CancellationToken cancellationToken) =>
        Ok(await _pizzaService.GetAllAsync(cancellationToken));

    [HttpGet("{id:int}")]
    [ProducesResponseType(typeof(Pizza), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<Pizza>> Get(int id, CancellationToken cancellationToken)
    {
        var pizza = await _pizzaService.GetByIdAsync(id, cancellationToken);
        return pizza is null ? NotFound() : Ok(pizza);
    }

    [HttpPost]
    [ProducesResponseType(typeof(Pizza), StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> Create(Pizza pizza, CancellationToken cancellationToken)
    {
        var created = await _pizzaService.AddAsync(pizza, cancellationToken);
        return CreatedAtAction(nameof(Get), new { id = created.Id }, created);
    }

    [HttpPut("{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Update(int id, Pizza pizza, CancellationToken cancellationToken)
    {
        if (id != pizza.Id)
        {
            return BadRequest();
        }

        var updated = await _pizzaService.UpdateAsync(pizza, cancellationToken);
        return updated ? NoContent() : NotFound();
    }

    [HttpDelete("{id:int}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Delete(int id, CancellationToken cancellationToken)
    {
        var deleted = await _pizzaService.DeleteAsync(id, cancellationToken);
        return deleted ? NoContent() : NotFound();
    }
}
