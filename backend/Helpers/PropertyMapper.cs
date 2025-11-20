using PropertiesApi.Models;
using PropertiesApi.DTOs;

namespace PropertiesApi.Helpers;

public static class PropertyMapper
{
	public static PropertyDto ToDto(Property property)
	{
		return new PropertyDto
		{
			Id = property.Id,
			IdOwner = property.IdOwner,
			Name = property.Name,
			AddressProperty = property.AddressProperty,
			PriceProperty = property.PriceProperty,
			Image = property.Image
		};
	}

	public static Property FromCreateDto(CreatePropertyDto dto)
	{
		return new Property
		{
			IdOwner = dto.IdOwner,
			Name = dto.Name,
			AddressProperty = dto.AddressProperty,
			PriceProperty = dto.PriceProperty,
			Image = dto.Image
		};
	}

	public static void ApplyUpdate(Property property, UpdatePropertyDto dto)
	{
		property.IdOwner = dto.IdOwner;
		property.Name = dto.Name;
		property.AddressProperty = dto.AddressProperty;
		property.PriceProperty = dto.PriceProperty;
		property.Image = dto.Image;
	}
}
