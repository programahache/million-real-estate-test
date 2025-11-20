namespace PropertiesApi.DTOs;

public class CreatePropertyDto
{
    public string? IdOwner { get; set; }
    public string? Name { get; set; }
    public string? AddressProperty { get; set; }
    public decimal? PriceProperty { get; set; }
    public string? Image { get; set; }
}
