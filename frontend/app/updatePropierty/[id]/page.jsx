'use client'
import { useState, useEffect } from 'react'
import { FiUploadCloud, FiImage } from "react-icons/fi"
import { uploadToCloudinary, updateProperty, getPropertyById } from '@/lib/propertiesApi';
import { useParams } from 'next/navigation';



function page() {
    const params = useParams();
    const [property, setProperty] = useState({
        idOwner: "999",
        name: "",
        addressProperty: "",
        priceProperty: 0,
        image: "",
    })
    const [uploading, setUploading] = useState(false);
    const [imageLoading, setImageLoading] = useState(false)


    useEffect(() => {
        const fetchProperty = async () => {
            try {
                const propertyData = await getPropertyById(params.id);
                setProperty(propertyData);
            } catch (error) {
                console.error("Error al obtener la propiedad:", error);
            }
        };
        fetchProperty();
    }, [params.id]);


    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageLoading(true);
            const imageUrl = await uploadToCloudinary(file);
            setProperty({ ...property, image: imageUrl });
            console.log(imageUrl);
            setImageLoading(false);
        }
    };

    const handlerSaveProperty = async (e) => {
        e.preventDefault();
        const errors = [];

        if (!property.idOwner || property.idOwner.trim() === "") {
            errors.push("El ID del propietario es obligatorio.");
        }

        if (!property.name || property.name.trim() === "") {
            errors.push("El nombre de la propiedad es obligatorio.");
        }

        if (!property.addressProperty || property.addressProperty.trim() === "") {
            errors.push("La dirección de la propiedad es obligatoria.");
        }

        if (!property.priceProperty || property.priceProperty <= 0) {
            errors.push("El precio debe ser mayor que 0.");
        }

        if (!property.image || property.image.trim() === "") {
            errors.push("Debes subir una imagen de la propiedad.");
        }


        if (errors.length > 0) {
            alert(errors.join("\n"));
            return;
        }


        try {
            await updateProperty(params.id,property);
            console.log("Propiedad actualizada exitosamente");
            alert("Propiedad actualizada exitosamente ");
        } catch (error) {
            console.error("Error al actualizar la propiedad:", error);
            alert("Hubo un error al actualizar la propiedad");
        }
    };


    return (
        <div className="p-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">
            <div className="max-w-7xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Actualizar Propiedad</h1>
                    <p className="text-gray-600 mt-2">Completa la información para actualizar una propiedad</p>
                </div>

                <form className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* LEFT CARD - Property Preview */}
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 flex flex-col gap-5 h-fit sticky top-6">
                        <div className="flex items-center gap-2 mb-2">
                            <FiImage className="text-blue-600" />
                            <h3 className="font-semibold text-gray-900">Vista Previa</h3>
                        </div>

                        {/* Image with Skeleton */}
                        <div className="w-full">
                            {property.image ? (
                                <div className="relative group">
                                    {imageLoading && <div className="absolute inset-0 bg-gray-200 rounded-xl animate-pulse" />}
                                    <img
                                        src={property.image || "/placeholder.svg"}
                                        alt="preview"
                                        onLoad={() => setImageLoading(false)}
                                        className="w-full h-56 object-cover rounded-xl transition-opacity"
                                        style={{ opacity: imageLoading ? 0 : 1 }}
                                    />
                                </div>
                            ) : (
                                <div className="w-full h-56 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center">
                                    <div className="text-center">
                                        <FiImage className="text-gray-400 text-5xl mx-auto mb-2" />
                                        <p className="text-gray-500 text-sm">Sin imagen</p>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Name + Address */}
                        <div className="space-y-2">
                            <p className="text-gray-900 font-bold text-xl">{property.name || "Nombre de la propiedad"}</p>
                            <p className="text-gray-600 text-sm flex items-start gap-2">
                                <span className="text-gray-400">📍</span>
                                {property.addressProperty || "Dirección de la propiedad"}
                            </p>
                        </div>

                        {/* Price */}
                        <div className="py-4 px-5 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100">
                            <p className="text-xs text-gray-600 mb-1">Precio</p>
                            <p className="text-gray-900 font-bold text-2xl">
                                ${property.priceProperty ? Number(property.priceProperty).toLocaleString() : "0"}
                            </p>
                        </div>

                        {/* Button */}
                        <button
                            type="button"
                            disabled={uploading}
                            onClick={handlerSaveProperty}
                            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-[1.02] active:scale-[0.98]"
                        >
                            {uploading ? "Guardando..." : "Guardar Propiedad"}
                        </button>
                    </div>

                    {/* RIGHT SIDE - Form */}
                    <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
                        {/* Photo Upload */}
                        <div className="mb-8">
                            <h2 className="text-gray-900 font-bold text-lg mb-4 flex items-center gap-2">
                                <FiUploadCloud className="text-blue-600" />
                                Añadir foto de la propiedad
                            </h2>

                            <label
                                htmlFor="fileInput"
                                className="relative border-dashed border-2 border-gray-300 rounded-2xl w-full h-56 flex flex-col justify-center items-center cursor-pointer hover:border-blue-400 hover:bg-blue-50/50 transition-all group"
                            >
                                <div className="flex flex-col items-center">
                                    <div className="p-4 bg-blue-100 rounded-full mb-4 group-hover:bg-blue-200 transition-colors">
                                        <FiUploadCloud className="text-blue-600 text-5xl" />
                                    </div>
                                    <p className="text-gray-700 font-medium mb-1">
                                        {uploading ? "Subiendo imagen..." : "Clic para cargar imagen"}
                                    </p>
                                    <p className="text-gray-500 text-sm">PNG, JPG, WEBP hasta 10MB</p>
                                </div>

                                {uploading && (
                                    <div className="absolute bottom-4 left-4 right-4">
                                        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                                            <div className="bg-blue-600 h-full rounded-full animate-pulse" style={{ width: "60%" }} />
                                        </div>
                                    </div>
                                )}
                            </label>

                            <input id="fileInput" type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                        </div>

                        {/* Property Information */}
                        <div>
                            <h2 className="text-gray-900 font-bold text-lg mb-6">Información de la propiedad</h2>

                            {/* Grid of Inputs */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Name */}
                                <div className="md:col-span-2">
                                    <label className="text-gray-700 text-sm font-medium mb-2 block">Nombre de la propiedad</label>
                                    <input
                                        type="text"
                                        placeholder="Ej: Casa moderna con vista al mar"
                                        value={property.name}
                                        onChange={(e) => setProperty({ ...property, name: e.target.value })}
                                        className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all hover:border-gray-300"
                                    />
                                </div>

                                {/* Address */}
                                <div className="md:col-span-2">
                                    <label className="text-gray-700 text-sm font-medium mb-2 block">Dirección</label>
                                    <input
                                        type="text"
                                        placeholder="Ej: Av. Principal 123, Ciudad"
                                        value={property.addressProperty}
                                        onChange={(e) =>
                                            setProperty({
                                                ...property,
                                                addressProperty: e.target.value,
                                            })
                                        }
                                        className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all hover:border-gray-300"
                                    />
                                </div>

                                {/* Price */}
                                <div>
                                    <label className="text-gray-700 text-sm font-medium mb-2 block">Precio</label>
                                    <div className="relative">
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">$</span>
                                        <input
                                            type="number"
                                            placeholder="0"
                                            value={property.priceProperty}
                                            onChange={(e) =>
                                                setProperty({
                                                    ...property,
                                                    priceProperty: e.target.value,
                                                })
                                            }
                                            className="w-full border-2 border-gray-200 rounded-xl pl-8 pr-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 focus:outline-none transition-all hover:border-gray-300"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default page