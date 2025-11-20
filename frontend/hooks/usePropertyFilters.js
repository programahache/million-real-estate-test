import { useState } from "react";
import { getFilteredProperties } from "../lib/propertiesApi";

export const usePropertyFilters = () => {
  const [filters, setFilters] = useState({
    name: "",
    address: "",
    minPrice: "",
    maxPrice: "",
  });

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchProperties = async (customFilters = filters) => {
    setLoading(true);

    try {
      const data = await getFilteredProperties(customFilters);
      setProperties(data);
    } catch (err) {
      console.error("Error aplicando filtros:", err);
    }

    setLoading(false);
  };

  return {
    filters,
    setFilters,
    properties,
    loading,
    searchProperties,
  };
};
