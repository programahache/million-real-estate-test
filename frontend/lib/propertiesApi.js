const API_BASE = "http://localhost:5070/api/properties";


// GET — lista con filtros
export async function getProperties(filters = {}) {
  const params = new URLSearchParams();

  if (filters.name) params.append("name", filters.name);
  if (filters.address) params.append("address", filters.address);
  if (filters.minPrice) params.append("minPrice", filters.minPrice);
  if (filters.maxPrice) params.append("maxPrice", filters.maxPrice);

  const url = `${API_BASE}?${params.toString()}`;

  const res = await fetch(url);
  if (!res.ok) throw new Error("Error obteniendo propiedades");

  return res.json();
}

// GET — propiedad individual
export async function getPropertyById(id) {
  const res = await fetch(`${API_BASE}/${id}`);
  if (!res.ok) throw new Error("Propiedad no encontrada");
  return res.json();
}

// POST — crear propiedad
export async function createProperty(data) {
  const res = await fetch(API_BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Error creando propiedad");

  return res.json();
}

// PUT — actualizar propiedad
export async function updateProperty(id, data) {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Error actualizando propiedad");
}

// DELETE — eliminar propiedad
export async function deleteProperty(id) {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) throw new Error("Error eliminando propiedad");
}


export const uploadToCloudinary = async (file) => {
  const data = new FormData();
  data.append("file", file);
  data.append("upload_preset", "propiedadesApi"); 
  data.append("cloud_name", "dtjfvy9jf"); 

  const res = await fetch(
    "https://api.cloudinary.com/v1_1/dtjfvy9jf/image/upload",
    {
      method: "POST",
      body: data,
    }
  );

  const json = await res.json();
  return json.secure_url; 
};


export const getFilteredProperties = async ({
  name,
  address,
  minPrice,
  maxPrice,
}) => {
  const params = new URLSearchParams();

  console.log(name, address, minPrice, maxPrice);

  if (name) params.append("name", name);
  if (address) params.append("address", address);
  if (minPrice) params.append("minPrice", minPrice);
  if (maxPrice) params.append("maxPrice", maxPrice);

  const res = await fetch(`${API_BASE}?${params.toString()}`);

  if (!res.ok) {
    throw new Error("Error al obtener propiedades filtradas");
  }

  return await res.json();
};