import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import PageShell from "../../components/PageShell/PageShell";
import { clearSession, getCurrentSession } from "../../service/auth";

function AccountPage() {
  const session = getCurrentSession();
  const navigate = useNavigate();
  const [logoutError, setLogoutError] = useState("");

  if (!session) {
    return <Navigate replace to="/login" />;
  }

  function handleLogout() {
    try {
      clearSession();
      navigate("/login", { replace: true });
    } catch (error) {
      setLogoutError(
        error instanceof Error
          ? error.message
          : "No se pudo cerrar la sesión. Intentá nuevamente.",
      );
    }
  }

  return (
    <PageShell>
      <section className="mx-auto min-h-[65vh] max-w-4xl px-6 py-16 sm:px-8 sm:py-24">
        <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-stride-lime">
          Cuenta STEPS®
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-[-0.055em] sm:text-4xl">
          Hola, {session.name}.
        </h1>
        <div className="mt-9 border-y border-white/10 py-6">
          <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-stride-muted">
            Correo electrónico
          </p>
          <p className="mt-2 text-sm text-stride-bone">{session.email}</p>
        </div>
        {logoutError && (
          <p
            className="mt-5 border border-red-300/20 px-4 py-3 text-xs text-red-200"
            role="alert"
          >
            {logoutError}
          </p>
        )}
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            className="inline-flex min-h-11 items-center justify-center bg-stride-lime px-5 text-[9px] font-extrabold uppercase tracking-[0.14em] text-stride-black transition hover:bg-[#d5ff78]"
            to="/#tienda"
          >
            Volver a la tienda
          </Link>
          <button
            className="min-h-11 border border-white/20 px-5 text-[9px] font-bold uppercase tracking-[0.14em] text-stride-gray transition hover:border-stride-bone hover:text-stride-bone"
            onClick={handleLogout}
            type="button"
          >
            Cerrar sesión
          </button>
        </div>
      </section>
    </PageShell>
  );
}

export default AccountPage;
