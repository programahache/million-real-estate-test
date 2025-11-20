import React from 'react'

function page() {
    const agradecimiento = `
Hola equipo, primero que todo quiero darles las gracias por la oportunidad de presentar esta prueba técnica.

Todo este proyecto en su totalidad fue elaborado por mí con el propósito de demostrarles —y también demostrarme a mí mismo— mis habilidades como desarrollador fullstack. Cuento con buena experiencia trabajando con estas tecnologías en distintos proyectos, y gracias a eso he podido mejorar y descubrir la pasión que siento por lo que hago.

Realicé este proyecto con mucho empeño, siguiendo los lineamientos establecidos en el requerimiento, porque realmente me gustaría ser parte del equipo. Espero que les guste mi prueba técnica.

Att: Harold Palacios
`;

  return (
    <div className="min-h-screen  from-slate-50 to-slate-100 p-6 flex items-center justify-center">
      <div className="max-w-3xl w-full">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-t-2xl p-8 text-white shadow-xl">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-3xl font-bold border-2 border-white/30">
              HP
            </div>
            <div>
              <h1 className="text-4xl font-bold mb-1">Harold Palacios</h1>
              <p className="text-blue-100 text-lg">Desarrollador Fullstack</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-b-2xl shadow-xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-blue-600 font-semibold">@</span>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold mb-1">Email</p>
                <a
                  href="mailto:haroldandres1901@gmail.com"
                  className="text-gray-800 hover:text-blue-600 transition-colors break-all"
                >
                  haroldandres1901@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-green-600 font-semibold">📱</span>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold mb-1">Teléfono</p>
                <a href="tel:+573135289758" className="text-gray-800 hover:text-green-600 transition-colors">
                  +57 313 528 9758
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
              <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-white font-semibold">GH</span>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold mb-1">GitHub</p>
                <a
                  href="https://github.com/programahache"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-800 hover:text-gray-600 transition-colors break-all"
                >
                  github.com/programahache
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-white font-semibold">in</span>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase font-semibold mb-1">LinkedIn</p>
                <a
                  href="https://www.linkedin.com/in/harold-palacios/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-800 hover:text-blue-600 transition-colors break-all"
                >
                  linkedin.com/in/harold-palacios
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-8">
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-100">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            Mensaje para el equipo
              </h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">{agradecimiento}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default page