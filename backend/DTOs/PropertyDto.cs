namespace PropertiesApi.DTOs;

public class PropertyDto
{
    public string? Id { get; set; }
    public string? IdOwner { get; set; }
    public string? Name { get; set; }
    public string? AddressProperty { get; set; }
    public decimal? PriceProperty { get; set; }
    public string? Image { get; set; }
}
