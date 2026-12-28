import PageShell from "../../components/PageShell/PageShell";

const integrantes = [
  {
    id: 1,
    nombre: "Giuliano Garcia",
    foto: "https://avatars.githubusercontent.com/u/305927363?v=4", // URL de imagen de GitHub
  },
  {
    id: 2,
    nombre: "Eric Soto",
    foto: "https://avatars.githubusercontent.com/u/295853614?v=4", // URL de imagen de GitHub
  },
  {
    id: 3,
    nombre: "Santiago Montenegro",
    foto: "https://avatars.githubusercontent.com/u/76122919?v=4", // URL de imagen de GitHub
  },
  {
    id: 4,
    nombre: "Ruben Dominguez",
    foto: "https://avatars.githubusercontent.com/u/163949683?v=4", // URL de imagen de GitHub
  },
  {
    id: 5,
    nombre: "Sofia Quiroga",
    foto: "https://avatars.githubusercontent.com/u/297913002?v=4", // URL de imagen de GitHub
  },
];

function Nosotros() {
  return (
    <PageShell>

      {/* PRESENTACIÓN */}
      <section className="mx-auto max-w-7xl px-6 py-20 text-center sm:px-10">

        <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-stride-lime">
          CONOCÉ NUESTRO EQUIPO
        </p>

        <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
          MÁS ALLÁ DE TUS LÍMITES
        </h1>

        <div className="mx-auto mt-8 h-px w-24 bg-stride-lime" />

        <p className="mx-auto mt-10 max-w-3xl text-sm leading-7 text-stride-gray sm:text-base">
          En STEPS creemos que el deporte es mucho más que una actividad
          física. Es una forma de superarse, descubrir nuevas capacidades
          y alcanzar objetivos que alguna vez parecieron imposibles.
          Nuestra propuesta nace de la pasión por el movimiento, la
          indumentaria deportiva y el deseo de acompañar a cada persona
          en su propio camino.
        </p>

      </section>

      {/* NUESTRA IDENTIDAD */}
      <section className="bg-stride-ink py-20">

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 sm:px-10 md:grid-cols-2">

          <div>

            <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-stride-lime">
              NUESTRA IDENTIDAD
            </p>

            <h2 className="mb-6 text-3xl font-semibold tracking-tight sm:text-4xl">
              Creemos en cada paso del camino.
            </h2>

            <p className="mb-5 text-sm leading-7 text-stride-gray">
              STEPS representa el esfuerzo, la constancia y la decisión
              de avanzar. Entendemos que cada persona tiene sus propios
              desafíos y que cada pequeño progreso forma parte de una
              meta mucho más grande.
            </p>

            <p className="text-sm leading-7 text-stride-gray">
              Buscamos ofrecer productos que acompañen el entrenamiento
              y la vida cotidiana, combinando comodidad, estilo y
              funcionalidad. Queremos ser parte de cada paso, desde el
              primer intento hasta el próximo gran objetivo.
            </p>

          </div>

          <div className="border border-stride-lime/40 p-10 text-center">

            <h3 className="text-5xl font-black italic tracking-tight">
              STEPS<span className="text-stride-lime">.</span>
            </h3>

            <p className="mt-8 text-sm text-stride-gray">
              No se trata solamente de llegar.
            </p>

            <p className="mt-2 text-lg font-semibold text-stride-lime">
              Se trata de seguir avanzando.
            </p>

          </div>

        </div>

      </section>

      {/* EQUIPO */}
      <section className="mx-auto max-w-7xl px-6 py-20 sm:px-10">

        <div className="mb-14 text-center">

          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-stride-lime">
            QUIÉNES SOMOS
          </p>

          <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
            NUESTRO EQUIPO
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-stride-gray">
            Detrás de STEPS hay un equipo que comparte ideas,
            conocimientos y objetivos para construir un proyecto
            en constante crecimiento.
          </p>

        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {integrantes.map((integrante) => (

            <article
              key={integrante.id}
              className="group overflow-hidden border border-stride-bone/10 bg-stride-ink transition duration-300 hover:-translate-y-1 hover:border-stride-lime/60"
            >

              {/* FOTOGRAFÍA */}
              <div className="flex h-64 items-center justify-center overflow-hidden bg-stride-black">

                {integrante.foto ? (

                  <img
                    src={integrante.foto}
                    alt={integrante.nombre}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />

                ) : (

                  <div className="flex h-28 w-28 items-center justify-center rounded-full bg-stride-lime text-3xl font-bold text-stride-black">
                    {integrante.nombre
                      .split(" ")
                      .map((palabra) => palabra[0])
                      .join("")}
                  </div>

                )}

              </div>

              {/* INFORMACIÓN */}
              <div className="p-6 text-center">

                <h3 className="text-base font-semibold">
                  {integrante.nombre}
                </h3>

                <div className="mx-auto mt-4 h-px w-10 bg-stride-lime transition-all duration-300 group-hover:w-20" />

              </div>

            </article>

          ))}

        </div>

      </section>

      {/* MENSAJE FINAL */}
      <section className="bg-stride-lime px-6 py-16 text-center text-stride-black">

        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          CADA PASO CUENTA.
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-7">
          El camino hacia tus objetivos comienza con una decisión.
          Nosotros estamos para acompañarte.
        </p>

      </section>

    </PageShell>
  );
}

export default Nosotros;