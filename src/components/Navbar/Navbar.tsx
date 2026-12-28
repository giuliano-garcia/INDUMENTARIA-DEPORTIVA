import { useState, type FormEvent, type ReactNode } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import useCart from "../../hooks/useCart";
import { getCurrentSession } from "../../service/auth";

type IconName = "search" | "bag" | "user" | "menu" | "close" | "arrow";

function Icon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    search: (
      <>
        <circle cx="10.8" cy="10.8" r="6.8" />
        <path d="m16 16 4.5 4.5" />
      </>
    ),
    bag: (
      <>
        <path d="M5 8h14l1 13H4L5 8Z" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20a7 7 0 0 1 14 0" />
      </>
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    close: <path d="m6 6 12 12M18 6 6 18" />,
    arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  };

  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
      viewBox="0 0 24 24"
    >
      {paths[name]}
    </svg>
  );
}

function Navbar() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const { pathname, hash } = useLocation();
  const { itemCount } = useCart();
  const session = getCurrentSession();

  function isActiveLink(to: string): boolean {
    const [path, targetHash] = to.split("#");
    if (targetHash) {
      return pathname === path && hash === `#${targetHash}`;
    }

    return (pathname === path || (path === "/" && pathname === "/inicio")) &&
      !hash;
  }

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = search.trim();
    navigate(query ? `/?q=${encodeURIComponent(query)}#tienda` : "/#tienda");
    setSearchOpen(false);
    setMobileMenuOpen(false);
  }

  const navLinks = [
    { label: "Inicio", to: "/" },
    { label: "Tienda", to: "/#tienda" },
    { label: "Categorías", to: "/#categorias" },
    { label: "Ofertas", to: "/#ofertas" },
    { label: "Nosotros", to: "/nosotros" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b `border-white/[0.8]` bg-stride-black text-stride-bone">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          aria-label="STEPS, volver al inicio"
          className="group inline-flex items-start text-[1.65rem] font-extrabold tracking-[-0.09em]"
          to="/"
        >
          STEPS
          <span className="ml-0.5 mt-1 text-[9px] font-semibold tracking-normal text-stride-lime">
            ®
          </span>
        </Link>

        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-8 md:flex"
        >
          {navLinks.map((link) => (
            <Link
              aria-current={isActiveLink(link.to) ? "location" : undefined}
              className={`relative py-2 text-[10px] font-semibold uppercase tracking-[0.16em] transition after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-stride-lime after:transition-transform ${isActiveLink(link.to)
                ? "text-stride-lime after:scale-x-100"
                : "text-stride-gray after:scale-x-0 hover:text-stride-bone hover:after:scale-x-100"
                }`}
              key={link.label}
              to={link.to}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 sm:gap-2">
          <button
            aria-expanded={searchOpen}
            aria-controls="store-search-panel"
            aria-label={searchOpen ? "Cerrar búsqueda" : "Buscar productos"}
            className="inline-flex h-10 w-10 items-center justify-center text-stride-bone transition hover:text-stride-lime"
            onClick={() => {
              setSearchOpen((open) => !open);
              setMobileMenuOpen(false);
            }}
            type="button"
          >
            <Icon name="search" />
          </button>
          <Link
            aria-label={`Carrito, ${itemCount} ${itemCount === 1 ? "producto" : "productos"
              }`}
            className="relative inline-flex h-10 w-10 items-center justify-center text-stride-bone transition hover:text-stride-lime"
            to="/carrito"
          >
            <Icon name="bag" />
            <span className="absolute right-0 top-0 flex `h-[17px] min-w-[17px]^` items-center justify-center rounded-full bg-stride-lime px-1 text-[9px] font-bold text-stride-black">
              {itemCount}
            </span>
          </Link>
          <Link
            aria-label={
              session?.role === "admin"
                ? "Panel de administración"
                : session
                  ? "Mi cuenta"
                  : "Iniciar sesión"
            }
            className="hidden h-10 w-10 items-center justify-center text-stride-bone transition hover:text-stride-lime sm:inline-flex"
            to={
              session?.role === "admin"
                ? "/admin"
                : session
                  ? "/cuenta"
                  : "/login"
            }
          >
            <Icon name="user" />
          </Link>
          <button
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            className="inline-flex h-10 w-10 items-center justify-center text-stride-bone md:hidden"
            onClick={() => {
              setMobileMenuOpen((open) => !open);
              setSearchOpen(false);
            }}
            type="button"
          >
            <Icon name={mobileMenuOpen ? "close" : "menu"} />
          </button>
        </div>
      </div>

      {searchOpen && (
        <form
          className="interface-reveal border-t ` border-white/[0.08]` bg-stride-black px-5 py-4 sm:px-8 lg:px-12"
          id="store-search-panel"
          onSubmit={handleSearch}
          role="search"
        >
          <div className="mx-auto flex `max-w-[1440px]` items-center gap-4">
            <label className="sr-only" htmlFor="store-search">
              Buscar productos
            </label>
            <input
              autoFocus
              className="h-11 min-w-0 flex-1 border-b border-white/20 bg-transparent text-sm text-stride-bone outline-none placeholder:text-stride-muted focus:border-stride-lime"
              id="store-search"
              onChange={(event) => setSearch(event.target.value)}
              placeholder="¿Qué estás buscando?"
              type="search"
              value={search}
            />
            <button
              className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-stride-lime transition hover:text-stride-bone"
              type="submit"
            >
              Buscar <Icon name="arrow" />
            </button>
          </div>
        </form>
      )}

      {mobileMenuOpen && (
        <nav
          aria-label="Navegación móvil"
          className="interface-reveal border-t ` border-white/[0.08]` bg-stride-black px-6 py-3 md:hidden"
          id="mobile-navigation"
        >
          {navLinks.map((link) => (
            <Link
              aria-current={isActiveLink(link.to) ? "location" : undefined}
              className={`block border-b border-white/[0.07] py-4 text-xs font-semibold uppercase tracking-[0.18em] last:border-0 ${isActiveLink(link.to) ? "text-stride-lime" : "text-stride-bone"
                }`}
              key={link.label}
              onClick={() => setMobileMenuOpen(false)}
              to={link.to}
            >
              {link.label}
            </Link>
          ))}
          <Link
            className="flex items-center gap-3 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-stride-lime sm:hidden"
            onClick={() => setMobileMenuOpen(false)}
            to={
              session?.role === "admin"
                ? "/admin"
                : session
                  ? "/cuenta"
                  : "/login"
            }
          >
            <Icon name="user" /> {session?.role === "admin" ? "Administración" : session ? "Mi cuenta" : "Iniciar sesión"}
          </Link>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
