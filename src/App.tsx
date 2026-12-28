import { useEffect } from "react";
import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import PageShell from "./components/PageShell/PageShell";
import CartProvider from "./context/CartProvider";
import Login from "./pages/login/Login";
import Home from "./pages/home/home";
import AccountPage from "./pages/store/AccountPage";
import CartPage from "./pages/store/CartPage";
import ProductDetailPage from "./pages/store/ProductDetailPage";
import AdminPage from "./pages/panel-admin/admin";
import Nosotros from "./pages/nosotros/nosotros";

function ScrollToRouteTarget() {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";

    if (hash) {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({
        behavior,
        block: "start",
      });
      return;
    }

    window.scrollTo({ top: 0, behavior });
  }, [hash, pathname]);

  return null;
}

function NotFoundPage() {
  return (
    <PageShell>
      <section
        aria-labelledby="not-found-title"
        className="mx-auto flex min-h-[65vh] max-w-7xl flex-col items-start justify-center px-6 py-20 sm:px-10"
      >
        <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.22em] text-stride-lime">
          STEPS / 404
        </p>
        <h1
          className="max-w-2xl text-3xl font-semibold tracking-[-0.05em] text-stride-bone sm:text-5xl"
          id="not-found-title"
        >
          No encontramos esta página.
        </h1>
        <p className="mt-4 max-w-lg text-sm leading-6 text-stride-gray">
          Revisá el enlace o volvé al inicio para seguir explorando la tienda.
        </p>
        <Link
          className="mt-8 inline-flex min-h-11 items-center border border-stride-bone/25 px-5 text-xs font-semibold uppercase tracking-[0.12em] text-stride-bone transition hover:border-stride-lime hover:text-stride-lime active:scale-[0.98]"
          to="/"
        >
          Volver al inicio
        </Link>
      </section>
    </PageShell>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToRouteTarget />
      <CartProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/inicio" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/producto/:productId" element={<ProductDetailPage />} />
          <Route path="/carrito" element={<CartPage />} />
          <Route path="/cuenta" element={<AccountPage />} />
          <Route path="*" element={<NotFoundPage />} />
          <Route path="/nosotros" element={<Nosotros />} />
        </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App