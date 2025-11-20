using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace PropertiesApi.Models;

public class Property
{
    [BsonId]
    [BsonRepresentation(BsonType.ObjectId)]
    public string? Id { get; set; }   // ← MUY IMPORTANTE: string? (nullable)

    public string? IdOwner { get; set; }
    public string? Name { get; set; }
    public string? AddressProperty { get; set; }
    public decimal? PriceProperty { get; set; }
    public string? Image { get; set; }
}
