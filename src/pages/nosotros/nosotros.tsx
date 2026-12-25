const integrantes = [
  { id: 1, nombre: 'Integrante 1' },
  { id: 2, nombre: 'Integrante 2' },
  { id: 3, nombre: 'Integrante 3' },
  { id: 4, nombre: 'Integrante 4' },
  { id: 5, nombre: 'Integrante 5' },
]

function Nosotros() {
  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      {/* PORTADA */}
      <section className="bg-slate-950 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-red-500 uppercase tracking-[0.3em] text-sm mb-4">
            Nuestra identidad
          </p>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Acerca de Nosotros
          </h1>
          <p className="max-w-2xl mx-auto text-slate-300 text-lg">
            Conocé nuestra historia, nuestros valores y al equipo
            que hace posible este proyecto.
          </p>
        </div>
      </section>
      {/* INFORMACIÓN DEL EQUIPO */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-red-600 font-semibold uppercase tracking-widest text-sm mb-3">
              Quiénes somos
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Más que indumentaria, una forma de vivir el deporte.
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Somos un equipo comprometido con la calidad, la innovación
              y la pasión por el deporte. Trabajamos para ofrecer productos
              que acompañen a cada persona en sus desafíos y objetivos.
            </p>
          </div>
          {/* ESPACIO PARA IMAGEN INSTITUCIONAL */}
          <div className="min-h-72 bg-slate-200 rounded-2xl flex items-center justify-center border-2 border-dashed border-slate-400">
            <span className="text-slate-500 text-sm">
              Espacio para imagen de la empresa
            </span>
          </div>
        </div>
      </section>
      {/* FRASE DEL EQUIPO */}
      <section className="bg-slate-900 text-white py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-red-500 uppercase tracking-widest text-sm mb-5">
            Nuestra filosofía
          </p>
          <blockquote className="text-2xl md:text-3xl font-semibold leading-relaxed">
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            La pasión nos une y el trabajo en equipo nos impulsa."
          </blockquote>
          <p className="text-slate-400 mt-6">
            Una frase que representa a nuestro equipo.
          </p>
        </div>
      </section>
      {/* GALERÍA DE INTEGRANTES */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-red-600 uppercase tracking-widest text-sm mb-3">
              Nuestro equipo
            </p>
            <h2 className="text-3xl md:text-4xl font-bold">
              Las personas detrás del proyecto
            </h2>
            <p className="text-slate-500 mt-4">
              Conocé a quienes forman parte de nuestro equipo.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {integrantes.map((integrante) => (
              <article
                key={integrante.id}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow"
              >
                {/* ESPACIO PARA FOTO O AVATAR */}
                <div className="h-64 bg-slate-200 flex items-center justify-center border-b border-slate-300">
                  <div className="w-28 h-28 rounded-full bg-slate-300 flex items-center justify-center text-5xl">
                    👤
                  </div>
                </div>
                <div className="p-5 text-center">
                  <h3 className="font-bold text-lg">
                    {integrante.nombre}
                  </h3>
                  <p className="text-slate-500 text-sm mt-2">
                    Integrante del equipo
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default Nosotros