function Footer() {
  return (
    <footer className="bg-slate-950 text-white">

      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-3">

        {/* Información de la tienda */}
        <div>
          <h2 className="text-2xl font-extrabold tracking-wide">
            SPORT<span className="text-blue-500"> ECOMMERCE</span>
          </h2>

          <p className="mt-4 max-w-sm text-sm leading-7 text-gray-400">
            Tu espacio para encontrar indumentaria deportiva,
            diseños digitales y molderías.
          </p>
        </div>

        {/* Navegación */}
        <div>
          <h3 className="mb-4 text-lg font-bold">
            Navegación
          </h3>

          <ul className="space-y-3 text-sm text-gray-400">
            <li>
              <a href="/" className="transition hover:text-blue-400">
                Inicio
              </a>
            </li>

            <li>
              <a href="/#catalogo" className="transition hover:text-blue-400">
                Catálogo
              </a>
            </li>

            <li>
              <a href="/nosotros" className="transition hover:text-blue-400">
                Nosotros
              </a>
            </li>
          </ul>
        </div>

        {/* Contacto */}
        <div>
          <h3 className="mb-4 text-lg font-bold">
            Contacto
          </h3>

          <p className="text-sm leading-7 text-gray-400">
            ¿Tenés alguna consulta?
          </p>

          <p className="mt-2 text-sm text-gray-400">
            Estamos para ayudarte.
          </p>
        </div>

      </div>

      {/* Derechos reservados */}
      <div className="border-t border-slate-800 px-6 py-5 text-center">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Sport Ecommerce.
          Todos los derechos reservados.
        </p>
      </div>

    </footer>
  );
}

export default Footer;