using Microsoft.AspNetCore.Mvc;
using PropertiesApi.Services;
using PropertiesApi.Models;
using PropertiesApi.DTOs;
using PropertiesApi.Helpers;


namespace PropertiesApi.Controllers;

[ApiController]
[Route("api/properties")]
public class PropertyController : ControllerBase
{
    private readonly PropertyService _service;

    public PropertyController(PropertyService service)
    {
        _service = service;
    }

    // GET con filtros
    [HttpGet]
    public async Task<IActionResult> Get(
     [FromQuery] string? name,
     [FromQuery] string? address,
     [FromQuery] decimal? minPrice,
     [FromQuery] decimal? maxPrice)
    {
        var properties = await _service.GetFilteredAsync(name, address, minPrice, maxPrice);

        var result = properties.Select(p => PropertyMapper.ToDto(p));

        return Ok(result);
    }

    // GET /api/properties/{id}
    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(string id)
    {
        var property = await _service.GetByIdAsync(id);
        if (property == null) return NotFound();

        return Ok(PropertyMapper.ToDto(property));
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreatePropertyDto dto)
    {
        var property = PropertyMapper.FromCreateDto(dto);

        await _service.CreateAsync(property);

        return CreatedAtAction(nameof(GetById), new { id = property.Id }, PropertyMapper.ToDto(property));
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(string id, [FromBody] UpdatePropertyDto dto)
    {
        var existing = await _service.GetByIdAsync(id);
        if (existing == null) return NotFound();

        PropertyMapper.ApplyUpdate(existing, dto);

        await _service.UpdateAsync(id, existing);

        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(string id)
    {
        var existing = await _service.GetByIdAsync(id);
        if (existing == null) return NotFound();

        await _service.DeleteAsync(id);

        return NoContent();
    }

}


