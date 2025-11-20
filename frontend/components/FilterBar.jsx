'use client'
import { FiSearch, FiX } from "react-icons/fi";

export default function FilterBar({ filters, setFilters, onSearch, onClear }) {

  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const handleSearch = () => {
    onSearch();
  };

  const handleClear = () => {
    setFilters({
      name: "",
      address: "",
      minPrice: "",
      maxPrice: ""
    });
    onClear && onClear();
  };

  return (
    <div className="p-5 bg-white rounded-xl border border-gray-200 shadow-sm mb-6 flex flex-col gap-4">
      <h3 className="text-lg font-semibold text-gray-800">Filtrar propiedades</h3>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

        {/* Name */}
        <div className="flex flex-col">
          <label className="text-sm text-gray-600 mb-1">Nombre</label>
          <input
            type="text"
            name="name"
            value={filters.name}
            onChange={handleChange}
            placeholder="Ej. Casa Moderna"
            className="border text-sm border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Address */}
        <div className="flex flex-col">
          <label className="text-sm text-gray-600 mb-1">Dirección</label>
          <input
            type="text"
            name="address"
            value={filters.address}
            onChange={handleChange}
            placeholder="Ej. Miami, Florida"
            className="border text-sm border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Min Price */}
        <div className="flex flex-col">
          <label className="text-sm text-gray-600 mb-1">Precio mínimo</label>
          <input
            type="number"
            name="minPrice"
            value={filters.minPrice}
            onChange={handleChange}
            placeholder="0"
            className="border text-sm border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Max Price */}
        <div className="flex flex-col">
          <label className="text-sm text-gray-600 mb-1">Precio máximo</label>
          <input
            type="number"
            name="maxPrice"
            value={filters.maxPrice}
            onChange={handleChange}
            placeholder="1000000"
            className="border text-sm border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-end gap-3 mt-2">
        <button
          onClick={handleClear}
          className="flex items-center gap-2 px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-all"
        >
          <FiX size={18} /> Limpiar
        </button>

        <button
          onClick={handleSearch}
          className="flex items-center gap-2 px-4 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all"
        >
          <FiSearch size={18} /> Buscar
        </button>
      </div>
    </div>
  );
}
