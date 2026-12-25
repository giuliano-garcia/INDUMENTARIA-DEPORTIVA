import { Link } from "react-router-dom";

const currentYear = new Date().getFullYear();

function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-stride-black text-stride-bone">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-6 py-14 sm:px-10 md:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-14 lg:py-[4.5rem]">
        <div>
          <Link
            aria-label="STEPS, volver al inicio"
            className="inline-flex items-start text-2xl font-extrabold tracking-[-0.09em]"
            to="/"
          >
            STEPS<span className="ml-0.5 mt-1 text-[9px] text-stride-lime">®</span>
          </Link>
          <p className="mt-4 max-w-[250px] text-xs leading-6 text-stride-gray">
            Indumentaria para quienes siguen avanzando. Diseñada para moverse
            con vos, todos los días.
          </p>
          <div className="mt-6 flex items-center gap-2">
            <a
              aria-label="Instagram"
              className="inline-flex h-9 w-9 items-center justify-center border border-white/10 text-stride-gray transition hover:border-stride-lime hover:text-stride-lime"
              href="https://www.instagram.com/"
              rel="noreferrer"
              target="_blank"
            >
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <rect height="17" rx="5" width="17" x="3.5" y="3.5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.8" cy="6.5" fill="currentColor" r=".8" />
              </svg>
            </a>
            <a
              aria-label="TikTok"
              className="inline-flex h-9 w-9 items-center justify-center border border-white/10 text-stride-gray transition hover:border-stride-lime hover:text-stride-lime"
              href="https://www.tiktok.com/"
              rel="noreferrer"
              target="_blank"
            >
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                viewBox="0 0 24 24"
              >
                <path d="M14 4v10.5a4.5 4.5 0 1 1-4-4.47M14 4c.5 3 2.5 4.5 5.5 4.8" />
              </svg>
            </a>
          </div>
        </div>

        <div>
          <h2 className="text-[10px] font-bold uppercase tracking-[0.2em]">
            Explorar
          </h2>
          <ul className="mt-5 space-y-3 text-xs text-stride-gray">
            <li><Link className="transition hover:text-stride-lime" to="/">Inicio</Link></li>
            <li><Link className="transition hover:text-stride-lime" to="/#tienda">Tienda</Link></li>
            <li><Link className="transition hover:text-stride-lime" to="/#categorias">Categorías</Link></li>
            <li><Link className="transition hover:text-stride-lime" to="/#ofertas">Ofertas</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-[10px] font-bold uppercase tracking-[0.2em]">
            Tu cuenta
          </h2>
          <ul className="mt-5 space-y-3 text-xs text-stride-gray">
            <li><Link className="transition hover:text-stride-lime" to="/login">Iniciar sesión</Link></li>
            <li><Link className="transition hover:text-stride-lime" to="/carrito">Carrito</Link></li>
            <li><Link className="transition hover:text-stride-lime" to="/#novedades">Nueva colección</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-[10px] font-bold uppercase tracking-[0.2em]">
            STEPS®
          </h2>
          <p className="mt-5 text-xs leading-6 text-stride-gray">
            Tienda online de indumentaria deportiva.
            <br />
            Hecho para seguir en movimiento.
          </p>
          <span className="mt-4 inline-block text-[9px] font-semibold uppercase tracking-[0.18em] text-stride-lime">
            A CADA PASO, CON VOS.
          </span>
        </div>
      </div>

      <div className="border-t border-white/[0.08] px-6 py-5 sm:px-10 lg:px-14">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-2 text-[9px] uppercase tracking-[0.14em] text-stride-muted sm:flex-row">
          <span>© {currentYear} STEPS®. Todos los derechos reservados.</span>
          <span>Diseñado para moverse.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
