import { useState } from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false)

  const cerrarMenu = () => {
    setMenuAbierto(false)
  }

  return (
    <nav className="w-full bg-slate-950 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <Link to="/" className="text-2xl font-bold tracking-wider">
          SPORTWEAR
        </Link>
        {/* MENU PARA PC */}
        <div className="hidden md:flex items-center gap-10">
          <Link to="/" className="hover:text-red-400 transition-colors">
            Inicio
          </Link>
          <Link to="/nosotros" className="hover:text-red-400 transition-colors">
            Nosotros
          </Link>
          <Link
            to="/login"
            className="border border-red-500 px-5 py-2 rounded-lg hover:bg-red-500 transition-colors"
          >
            Login
          </Link>
        </div>
        {/* BOTÓN TRES RAYITAS*/}
        <button
          onClick={() => setMenuAbierto(!menuAbierto)}
          className="md:hidden text-3xl"
          aria-label="Abrir o cerrar menú"
          aria-expanded={menuAbierto}
        >
          {menuAbierto ? '×' : '☰'}
        </button>
      </div>

      {/* MENÚ DESPLEGABLE CELULAR */}
      {menuAbierto && (
        <div className="md:hidden px-8 pb-6">
          <div className="relative flex flex-col gap-5 pl-7">
            {/* LÍNEA DE PUNTOS */}
            <div className="absolute left-1 top-2 bottom-2 border-l-2 border-dotted border-red-500" />
            <Link
              to="/"
              onClick={cerrarMenu}
              className="relative hover:text-red-400 transition-colors"
            >
              Inicio
            </Link>
            <Link
              to="/nosotros"
              onClick={cerrarMenu}
              className="relative hover:text-red-400 transition-colors"
            >
              Nosotros
            </Link>
            <Link
              to="/login"
              onClick={cerrarMenu}
              className="relative hover:text-red-400 transition-colors"
            >
              Login
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar