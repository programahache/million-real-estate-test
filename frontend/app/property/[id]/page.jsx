"use client"

import { useState, useEffect } from "react"
import {
    FaFacebookF,
    FaInstagram,
    FaTwitter,
    FaWhatsapp,
    FaPhoneAlt,
    FaMapMarkerAlt,
    FaBed,
    FaBath,
    FaRuler,
    FaBuilding,
    FaStar,
    FaCheckCircle,
    FaShareAlt,
    FaHeart,
    FaRegHeart,
    FaEllipsisV,
} from "react-icons/fa"
import { HiChatBubbleBottomCenterText } from "react-icons/hi2"
import { MdAttachMoney } from "react-icons/md"
import { BiCalendar } from "react-icons/bi"
import {getPropertyById} from "@/lib/propertiesApi"
import { useParams } from "next/navigation"

function page() {
    const [liked, setLiked] = useState(false)
    const [starred, setStarred] = useState(false)
    const [imageLoaded, setImageLoaded] = useState(false)
    const [property, setProperty] = useState({
        idOwner: "12345",
        name: "Luxury House",
        addressProperty: "Miami Beach, FL",
        priceProperty: 950000,
        image: "https://placehold.co/600x400"
    })
    const params = useParams()
    useEffect(() => {
        getPropertyById(params.id).then(property => {
            setProperty(property)
        })
    }, [])
    
    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Left Sidebar */}
            <aside className="w-96 bg-white p-8 shadow-lg">
                <h2 className="text-gray-600 text-sm font-medium mb-8">Detalles del dueño de la propiedad</h2>

                {/* Owner Profile */}
                <div className="flex flex-col items-center mb-8">
                    <div className="w-24 h-24 rounded-full overflow-hidden mb-4 ring-4 ring-gray-100">
                        <img src="/professional-man-portrait.png" alt="Owner" className="w-full h-full object-cover" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800">Gaston Lapierre</h3>
                    <p className="text-sm text-gray-500">({property?.idOwner})</p>
                </div>

                {/* Social Links */}
                <div className="flex justify-center gap-3 mb-8">
                    <button className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center">
                        <FaFacebookF size={16} />
                    </button>
                    <button className="w-10 h-10 rounded-lg bg-pink-50 text-pink-600 hover:bg-pink-600 hover:text-white transition-all flex items-center justify-center">
                        <FaInstagram size={16} />
                    </button>
                    <button className="w-10 h-10 rounded-lg bg-sky-50 text-sky-600 hover:bg-sky-600 hover:text-white transition-all flex items-center justify-center">
                        <FaTwitter size={16} />
                    </button>
                    <button className="w-10 h-10 rounded-lg bg-green-50 text-green-600 hover:bg-green-600 hover:text-white transition-all flex items-center justify-center">
                        <FaWhatsapp size={16} />
                    </button>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 mb-8">
                    <button className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-200">
                        <FaPhoneAlt size={14} />
                        Call Us
                    </button>
                    <button className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 shadow-lg shadow-green-200">
                        <HiChatBubbleBottomCenterText size={18} />
                        Message
                    </button>
                </div>

                {/* Schedule Form */}
                <div className="space-y-4">
                    <h3 className="text-gray-600 text-sm font-medium mb-4">Agendar visita</h3>

                    <input
                        type="date"
                        placeholder="dd-mm-yyyy"
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-gray-600 text-sm"
                    />

                    <input
                        type="time"
                        defaultValue="12:00"
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-gray-600 text-sm"
                    />

                    <input
                        type="text"
                        placeholder="Your Full Name"
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-gray-600 text-sm"
                    />

                    <input
                        type="email"
                        placeholder="Email"
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-gray-600 text-sm"
                    />

                    <input
                        type="tel"
                        placeholder="Number"
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-gray-600 text-sm"
                    />

                    <textarea
                        placeholder="Message"
                        rows="4"
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-gray-600 text-sm resize-none"
                    ></textarea>

                    <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-medium transition-all shadow-lg shadow-indigo-200">
                        Enviar información
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8">
                {/* Breadcrumb */}
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
                    <span className="text-indigo-600 font-medium">Real Estate</span>
                    <span>{">"}</span>
                    <span>Detalle de la propiedad</span>
                </div>

                {/* Property Image */}
                <div className="relative rounded-2xl overflow-hidden shadow-2xl mb-6">
                    {/* Skeleton */}
                    {!imageLoaded && (
                        <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-pulse" />
                    )}

                    <img
                        src={property?.image}
                        alt="Property"
                        className={`w-full h-[500px] object-cover transition-opacity duration-500 ${imageLoaded ? "opacity-100" : "opacity-0"}`}
                        onLoad={() => setImageLoaded(true)}
                    />

                    {/* For Sale Badge */}
                    <div className="absolute top-6 left-6 bg-orange-500 text-white px-4 py-2 rounded-lg font-medium shadow-lg">
                        a la venta
                    </div>
                </div>

                {/* Property Info */}
                <div className="bg-white rounded-2xl shadow-lg p-8">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-6">
                        <div className="flex-1">
                            <h1 className="text-2xl font-bold text-gray-800 mb-3">
                                {property?.name}
                            </h1>
                            <div className="flex items-center gap-2 text-gray-600">
                                <FaMapMarkerAlt className="text-indigo-600" />
                                <span className="text-sm">{property?.addressProperty}</span>
                            </div>
                        </div>

                        {/* Action Icons */}
                        <div className="flex items-center gap-3">
                            <button className="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600 transition-all flex items-center justify-center">
                                <FaShareAlt size={16} />
                            </button>
                            <button
                                onClick={() => setLiked(!liked)}
                                className={`w-10 h-10 rounded-lg transition-all flex items-center justify-center ${liked ? "bg-pink-100 text-pink-600" : "bg-gray-100 hover:bg-gray-200 text-gray-600"
                                    }`}
                            >
                                {liked ? <FaHeart size={16} /> : <FaRegHeart size={16} />}
                            </button>
                            <button
                                onClick={() => setStarred(!starred)}
                                className={`w-10 h-10 rounded-lg transition-all flex items-center justify-center ${starred ? "bg-yellow-100 text-yellow-600" : "bg-gray-100 hover:bg-gray-200 text-gray-600"
                                    }`}
                            >
                                <FaStar size={16} />
                            </button>
                            <button className="w-10 h-10 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600 transition-all flex items-center justify-center">
                                <FaEllipsisV size={16} />
                            </button>
                        </div>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                            <MdAttachMoney size={24} className="text-green-600" />
                        </div>
                        <span className="text-3xl font-bold text-gray-800">${property?.priceProperty}</span>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-6 gap-4 mb-8">
                        <div className="flex items-center gap-3 p-4 bg-indigo-50 rounded-xl">
                            <FaBed className="text-indigo-600" size={20} />
                            <div>
                                <div className="font-semibold text-gray-800">5 dormitorio</div>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 p-4 bg-purple-50 rounded-xl">
                            <FaBath className="text-purple-600" size={20} />
                            <div>
                                <div className="font-semibold text-gray-800">4 baños</div>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-xl">
                            <FaRuler className="text-blue-600" size={20} />
                            <div>
                                <div className="font-semibold text-gray-800">1800m</div>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 p-4 bg-pink-50 rounded-xl">
                            <FaBuilding className="text-pink-600" size={20} />
                            <div>
                                <div className="font-semibold text-gray-800">3 pisos</div>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 p-4 bg-yellow-50 rounded-xl">
                            <FaStar className="text-yellow-600" size={20} />
                            <div>
                                <div className="font-semibold text-gray-800">4.4 reseñas</div>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 p-4 bg-green-50 rounded-xl">
                            <FaCheckCircle className="text-green-600" size={20} />
                            <div>
                                <div className="font-semibold text-gray-800">Para Vender</div>
                            </div>
                        </div>
                    </div>

                    {/* Facilities */}
                    <div className="mb-8">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">Algunas facilidades :</h3>
                        <div className="flex flex-wrap gap-3">
                            {[
                                "Gran piscina",
                                "Cercano al aeropuerto",
                                "Jardin grande",
                                "4 parqueaderos",
                                "Electricidad 24/7",
                                "Teatro personal",
                            ].map((facility) => (
                                <span
                                    key={facility}
                                    className="px-4 py-2 bg-gray-100 hover:bg-indigo-50 hover:text-indigo-600 text-gray-700 rounded-lg text-sm font-medium transition-all cursor-default"
                                >
                                    {facility}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Property Details */}
                    <div className="border-t border-gray-200 pt-6">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">Detalles de la propiedad :</h3>
                        <p className="text-gray-600 leading-relaxed mb-4">
                           Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum id nesciunt repellat amet? Eaque porro maxime architecto obcaecati, deleniti, magni in quos, suscipit laboriosam omnis quibusdam cum asperiores tempore laudantium.
                        </p>
                        <button className="text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-2 transition-all">
                            Ver más detalles
                            <span>→</span>
                        </button>
                    </div>

                    {/* Date */}
                    <div className="flex justify-end mt-6">
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                            <BiCalendar size={16} />
                            <span>18 de Noviembre 2025</span>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}

export default page