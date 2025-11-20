"use client"

import { useRouter } from "next/navigation"

import { HiHome, HiUsers, HiPlusCircle } from "react-icons/hi2"

export default function Sidebar() {
    const router = useRouter()
    return (
        <aside className="w-64 h-screen bg-gradient-to-b from-gray-900 to-gray-950 flex flex-col border-r border-gray-800">
            {/* Header */}
            <div className="p-6 border-b border-gray-800">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                    Dashboard
                </h1>
                <p className="text-xs text-gray-500 mt-1">Panel de administración</p>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4">
                <span className="text-gray-500 uppercase text-xs font-semibold tracking-wider px-3 py-2 block">
                    Menú Principal
                </span>
                <ul className="flex flex-col gap-1 mt-3">
                    <li>
                        <button onClick={() => router.push('/dashboard')} className="w-full flex items-center gap-3 text-white hover:bg-gray-800/50 p-3 rounded-lg cursor-pointer transition-all duration-200 group">
                            <HiHome className="w-5 h-5 text-gray-400 group-hover:text-blue-400 transition-colors" />
                            <span className="font-medium">Propiedades</span>
                        </button>
                    </li>
                    <li>
                        <button onClick={() => router.push('/about')} className="w-full flex items-center gap-3 text-white hover:bg-gray-800/50 p-3 rounded-lg cursor-pointer transition-all duration-200 group">
                            <HiUsers className="w-5 h-5 text-gray-400 group-hover:text-blue-400 transition-colors" />
                            <span className="font-medium">Sobre mi</span>
                        </button>
                    </li>
                    <li>
                        <button onClick={() => router.push('/createPropierty')} className="w-full flex items-center gap-3 text-white bg-blue-600 hover:bg-blue-700 p-3 rounded-lg cursor-pointer transition-all duration-200 shadow-lg shadow-blue-600/20">
                            <HiPlusCircle className="w-5 h-5" />
                            <span className="font-medium">Añadir Propiedad</span>
                        </button>
                    </li>
                </ul>
            </nav>

            {/* Footer */}
            <div className="p-4 border-t border-gray-800">
                <div className="bg-gray-800/50 rounded-lg p-3">
                    <p className="text-xs text-gray-400">Harold Palacios</p>
                </div>
            </div>
        </aside>
    )
}
