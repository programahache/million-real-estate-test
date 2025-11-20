'use client'
import { useState } from "react";
import { FiEye, FiEdit, FiTrash2, FiSearch } from "react-icons/fi";
import { useRouter } from "next/navigation";
import { deleteProperty } from "../lib/propertiesApi";

export default function PropertyTable({ properties = [], onSearch, loading = false }) {
  const router = useRouter();
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 10;

  const totalPages = Math.max(1, Math.ceil(properties.length / PAGE_SIZE));
  const paginated = properties.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function handleDelete(id) {
    if (window.confirm("¿Estás seguro de eliminar esta propiedad?")) {
      deleteProperty(id);
      router.refresh();
    }
  }

  return (
    // <div className="p-6 bg-white rounded-sm  border border-gray-200">
    //   <div className="flex justify-between items-center mb-4 border-b border-gray-200 py-2">
    //     <h2 className="text-lg font-semibold">Todas las propiedades</h2>
    //     <div className="flex gap-2">
    //       <input type="text" placeholder="Buscar" className="p-2 rounded border border-gray-200" />
    //       <button className="p-2 bg-gray-100 rounded hover:bg-gray-200">
    //         <FiSearch className="text-gray-600" />
    //       </button>
    //     </div>
    //   </div>

    //   <div className="overflow-x-auto">
    //     <table className="min-w-full text-left border-separate border-spacing-y-3">
    //       <thead>
    //         <tr className="text-gray-600 text-sm">
    //           <th className="w-8"></th>
    //           <th className="pb-3">Nombre y foto</th>
    //           <th className="pb-3">Ubicacion</th>
    //           <th className="pb-3">Precio</th>
    //           <th className="pb-3">Acciones</th>
    //         </tr>
    //       </thead>

    //       <tbody>
    //         {paginated.map((p) => (
    //           <tr
    //             key={p.id}
    //             className="bg-gray-50 rounded-sm text-sm text-gray-700"
    //           >
    //             <td className="py-4 px-2">
    //               <input type="checkbox" className="cursor-pointer" />
    //             </td>

    //             {/* Photo + Name */}
    //             <td className="py-4 flex items-center gap-3">
    //               <img
    //                 src={p.image}
    //                 alt={p.name}
    //                 className="w-12 h-12 rounded-md object-cover"
    //               />
    //               <span className="font-medium">{p.name}</span>
    //             </td>

    //             {/* Address */}
    //             <td className="py-4">{p.addressProperty}</td>

    //             {/* Price */}
    //             <td className="py-4 font-semibold text-gray-900">
    //               ${Number(p.priceProperty).toLocaleString()}
    //             </td>

    //             {/* Action buttons */}
    //             <td className="py-4">
    //               <div className="flex gap-3">
    //                 <button className="p-2 bg-gray-100 rounded hover:bg-gray-200">
    //                   <FiEye className="text-gray-600" />
    //                 </button>
    //                 <button className="p-2 bg-purple-100 rounded hover:bg-purple-200">
    //                   <FiEdit className="text-purple-600" />
    //                 </button>
    //                 <button className="p-2 bg-red-100 rounded hover:bg-red-200">
    //                   <FiTrash2 className="text-red-600" />
    //                 </button>
    //               </div>
    //             </td>
    //           </tr>
    //         ))}
    //       </tbody>
    //     </table>
    //   </div>

    //   {/* Pagination */}
    //   <div className="flex justify-end mt-4 gap-2">
    //     <button
    //       className="px-3 py-1 border rounded text-sm"
    //       disabled={page === 1}
    //       onClick={() => setPage(page - 1)}
    //     >
    //       Previous
    //     </button>

    //     {[...Array(totalPages)].map((_, i) => (
    //       <button
    //         key={i}
    //         className={`px-3 py-1 border rounded text-sm ${page === i + 1 ? "bg-blue-600 text-white" : ""
    //           }`}
    //         onClick={() => setPage(i + 1)}
    //       >
    //         {i + 1}
    //       </button>
    //     ))}

    //     <button
    //       className="px-3 py-1 border rounded text-sm"
    //       disabled={page === totalPages}
    //       onClick={() => setPage(page + 1)}
    //     >
    //       Next
    //     </button>
    //   </div>
    // </div>
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Header Section */}
      <div className="flex justify-between items-center px-6 py-5 border-b border-gray-100">
        <h2 className="text-xl font-semibold text-gray-900">Todas las propiedades</h2>
        <div className="flex gap-2">
          <div className="relative">
            <input
              type="text"
              onChange={(e) => onSearch && onSearch({ name: e.target.value })}
              placeholder="Buscar propiedad..."
              className="pl-4 pr-10 py-2.5 w-64 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 hover:bg-gray-100 rounded-md transition-colors">
              <FiSearch className="text-gray-500" size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr className="text-gray-600 text-sm font-medium">
              <th className="w-12 px-6 py-4">
                <input
                  type="checkbox"
                  className="cursor-pointer w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
              </th>
              <th className="px-6 py-4 text-left">Nombre y foto</th>
              <th className="px-6 py-4 text-left">Ubicación</th>
              <th className="px-6 py-4 text-left">Precio</th>
              <th className="px-6 py-4 text-left">Acciones</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {loading && (
              <tr>
                <td colSpan={5} className="px-6 py-6 text-center text-gray-500 text-sm">Cargando...</td>
              </tr>
            )}
            {!loading && properties.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-6 text-center text-gray-500 text-sm">No hay propiedades para mostrar</td>
              </tr>
            )}
            {!loading && paginated.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50 transition-colors group">
                <td className="px-6 py-4">
                  <input
                    type="checkbox"
                    className="cursor-pointer w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                </td>

                {/* Photo + Name */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={p.image || "/placeholder.svg"}
                      alt={p.name}
                      className="w-14 h-14 rounded-lg object-cover shadow-sm ring-1 ring-gray-200"
                    />
                    <span className="font-medium text-gray-900">{p.name}</span>
                  </div>
                </td>

                {/* Address */}
                <td className="px-6 py-4 text-gray-600">{p.addressProperty}</td>

                {/* Price */}
                <td className="px-6 py-4">
                  <span className="font-semibold text-gray-900">${Number(p.priceProperty).toLocaleString()}</span>
                </td>

                {/* Action buttons */}
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button onClick={() => router.push(`/property/${p.id}`)} className="p-2.5 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 hover:scale-105 transition-all duration-200">
                      <FiEye size={18} />
                    </button>
                    <button onClick={() => router.push(`/updatePropierty/${p.id}`)} className="p-2.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 hover:scale-105 transition-all duration-200">
                      <FiEdit size={18} />
                    </button>
                    <button onClick={() => handleDelete(p.id)} className="p-2.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 hover:scale-105 transition-all duration-200">
                      <FiTrash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center px-6 py-4 border-t border-gray-100 bg-gray-50">
        <p className="text-sm text-gray-600">
          Página {page} de {totalPages}
        </p>
        <div className="flex gap-2">
          <button
            className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-white hover:border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            Anterior
          </button>

          <div className="flex gap-1">
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${page === i + 1
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-gray-700 hover:bg-white border border-transparent hover:border-gray-200"
                  }`}
                onClick={() => setPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <button
            className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-white hover:border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >
            Siguiente
          </button>
        </div>
      </div>
    </div>
  );
}
