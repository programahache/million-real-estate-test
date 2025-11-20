using MongoDB.Driver;
using PropertiesApi.Models;

namespace PropertiesApi.Services;

public class PropertyService
{
    private readonly IMongoCollection<Property> _collection;

    public PropertyService(IConfiguration config)
    {
        var client = new MongoClient(config["MongoDB:ConnectionString"]);
        var database = client.GetDatabase(config["MongoDB:DatabaseName"]);
        _collection = database.GetCollection<Property>(config["MongoDB:CollectionName"]);
    }

    // GET — obtener todos con filtros
    public async Task<List<Property>> GetFilteredAsync(string? name, string? address, decimal? minPrice, decimal? maxPrice)
    {
        var filter = Builders<Property>.Filter.Empty;

        if (!string.IsNullOrWhiteSpace(name))
            filter &= Builders<Property>.Filter.Regex("Name", new MongoDB.Bson.BsonRegularExpression(name, "i"));

        if (!string.IsNullOrWhiteSpace(address))
            filter &= Builders<Property>.Filter.Regex("AddressProperty", new MongoDB.Bson.BsonRegularExpression(address, "i"));

        if (minPrice.HasValue)
            filter &= Builders<Property>.Filter.Gte("PriceProperty", minPrice.Value);

        if (maxPrice.HasValue)
            filter &= Builders<Property>.Filter.Lte("PriceProperty", maxPrice.Value);

        return await _collection.Find(filter).ToListAsync();
    }

    // GET — obtener por ID
    public async Task<Property?> GetByIdAsync(string id) =>
        await _collection.Find(p => p.Id == id).FirstOrDefaultAsync();

    // POST — crear nuevo
    public async Task CreateAsync(Property property) =>
        await _collection.InsertOneAsync(property);

    // PUT — actualizar
    public async Task UpdateAsync(string id, Property property) =>
        await _collection.ReplaceOneAsync(p => p.Id == id, property);

    // DELETE — eliminar
    public async Task DeleteAsync(string id) =>
        await _collection.DeleteOneAsync(p => p.Id == id);
}
