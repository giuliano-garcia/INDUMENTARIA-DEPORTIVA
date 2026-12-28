import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authenticate, saveSession } from "../../service/auth";

function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span
      className={`inline-flex items-start font-extrabold tracking-[-0.075em] text-stride-bone ${
        compact ? "text-[1.7rem]" : "text-[1.85rem]"
      }`}
    >
      STEPS<span className="ml-0.5 mt-0.5 text-[0.47em] font-semibold tracking-normal text-stride-lime">®</span>
    </span>
  );
}

function EyeIcon({ visible }: { visible: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-[18px] w-[18px]"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {visible ? (
        <>
          <path d="M2.5 12s3.4-6 9.5-6 9.5 6 9.5 6-3.4 6-9.5 6-9.5-6-9.5-6Z" />
          <circle cx="12" cy="12" r="2.6" />
        </>
      ) : (
        <>
          <path d="m3 3 18 18" />
          <path d="M10.6 6.1A10.7 10.7 0 0 1 12 6c6.1 0 9.5 6 9.5 6a16.1 16.1 0 0 1-3.1 3.6M6.2 6.7C3.8 8.3 2.5 12 2.5 12s3.4 6 9.5 6c1.2 0 2.3-.2 3.3-.6" />
          <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
        </>
      )}
    </svg>
  );
}

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [formMessageType, setFormMessageType] = useState<"info" | "error">("info");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormMessage("");
    setFormMessageType("info");

    const trimmedEmail = email.trim();
    const nextEmailError = !trimmedEmail
      ? "Ingresá tu correo electrónico."
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)
        ? "Ingresá un correo electrónico válido."
        : "";
    const nextPasswordError = password ? "" : "Ingresá tu contraseña.";

    setEmailError(nextEmailError);
    setPasswordError(nextPasswordError);

    if (nextEmailError || nextPasswordError) {
      return;
    }

    try {
      const result = authenticate(trimmedEmail, password);
      if (!result.success) {
        setFormMessageType(
          result.reason === "invalid-credentials" ? "error" : "info",
        );
        setFormMessage(
          result.reason === "no-registered-users"
            ? "Todavía no hay cuentas registradas. El registro estará disponible próximamente."
            : "El correo o la contraseña no coinciden con una cuenta registrada.",
        );
        return;
      }

      saveSession(result.user, rememberMe);
      navigate(result.user.role === "admin" ? "/admin" : "/", { replace: true });
    } catch (error) {
      setFormMessageType("error");
      setFormMessage(
        error instanceof Error
          ? error.message
          : "No se pudo iniciar sesión. Intentá nuevamente.",
      );
    }
  }

  return (
    <main className="flex min-h-screen bg-stride-black text-stride-bone">
      <section
        aria-label="STEPS, más allá de tus límites"
        className="relative hidden min-h-screen w-[52%] overflow-hidden bg-cover bg-center lg:flex"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1800&q=88')",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-stride-black/45 via-stride-black/35 to-stride-black/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-stride-black/25 to-transparent" />
        <div className="relative z-10 flex w-full flex-col justify-between px-12 py-10 xl:px-[4.5rem] xl:py-12">
          <Link to="/" aria-label="STEPS, inicio" className="w-fit">
            <BrandMark />
          </Link>

          <div className="mb-5 max-w-xl">
            <span className="mb-5 block h-[3px] w-10 bg-stride-lime" />
            <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.32em] text-stride-lime">
              Diseñado para avanzar
            </p>
            <h1 className="max-w-[12ch] text-5xl font-extrabold leading-[0.98] tracking-[-0.065em] xl:text-[4.5rem]">
              MOVETE CON
              <br />
              PROPÓSITO<span className="text-stride-lime">.</span>
            </h1>
            <p className="mt-6 max-w-sm text-sm leading-6 text-stride-bone/75">
              Cada repetición, cada kilómetro, cada decisión. Vestite para
              moverte hacia lo que sigue.
            </p>
          </div>
          
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-stride-bone/20 pt-5 text-[10px] font-medium uppercase tracking-[0.2em] text-stride-bone/60">
            <span>MÁS ALLÁ DE TUS LÍMITES.</span>

            <div className="flex items-center gap-5">
              <span>STEPS® — 2026</span>

              <Link
                to="/"
                aria-label="Volver al inicio"
                className="group inline-flex min-h-10 items-center gap-2 border border-stride-lime/60 px-4 text-[9px] font-bold tracking-[0.16em] text-stride-lime transition duration-200 hover:bg-stride-lime hover:text-stride-black active:scale-[0.98]"
              >
                VOLVER A INICIO

                <svg
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 12H5m6 6-6-6 6-6" />
                </svg>
              </Link>
            </div>
          </div>

        </div>
      </section>

      <section className="flex min-h-screen w-full flex-col px-6 py-7 sm:px-10 lg:w-[48%] lg:justify-center lg:px-12 lg:py-10 xl:px-[5.5rem]">
        <header className="mb-12 flex items-center justify-between lg:hidden">
          <Link to="/" aria-label="STEPS, inicio" className="w-fit">
            <BrandMark compact />
          </Link>
          <span className="text-[9px] font-semibold tracking-[0.2em] text-stride-gray">
            MÁS ALLÁ DE TUS LÍMITES.
          </span>
        </header>

        <div className="mx-auto flex w-full max-w-[410px] flex-1 flex-col justify-center lg:flex-none">
          <div className="mb-9">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-stride-lime">
              Tu próximo movimiento empieza acá
            </p>
            <h2 className="text-[2.4rem] font-semibold leading-tight tracking-[-0.055em] text-stride-bone sm:text-[2.75rem]">
              Qué bueno verte.
            </h2>
            <p className="mt-3 text-sm leading-6 text-stride-gray">
              Ingresá a tu cuenta y seguí en movimiento.
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-[11px] font-semibold tracking-[0.02em] text-stride-bone/90"
              >
                Correo electrónico
              </label>
              <input
                autoComplete="email"
                className={`h-[52px] w-full rounded-sm border bg-stride-dark px-4 text-sm text-stride-bone outline-none transition placeholder:text-stride-muted focus:border-stride-lime focus:ring-2 focus:ring-stride-lime/10 ${
                  emailError
                    ? "border-red-400/80"
                    : email.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
                      ? "border-stride-lime/50"
                      : "border-white/10"
                }`}
                id="email"
                name="email"
                required
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (emailError) setEmailError("");
                  if (formMessage) setFormMessage("");
                }}
                placeholder="nombre@correo.com"
                type="email"
                value={email}
                aria-invalid={Boolean(emailError)}
                aria-describedby={emailError ? "email-error" : undefined}
              />
              {emailError && (
                <p id="email-error" className="mt-2 text-xs text-red-300">
                  {emailError}
                </p>
              )}
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-[11px] font-semibold tracking-[0.02em] text-stride-bone/90"
                >
                  Contraseña
                </label>
                <button
                  className="text-[11px] font-medium text-stride-gray transition hover:text-stride-lime focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stride-lime"
                  onClick={() => {
                    setFormMessageType("info");
                    setFormMessage(
                      "La recuperación de contraseña estará disponible cuando se habilite la creación de cuentas.",
                    );
                  }}
                  type="button"
                >
                  ¿Olvidaste tu contraseña?
                </button>
              </div>
              <div className="relative">
                <input
                  autoComplete="current-password"
                  className={`h-[52px] w-full rounded-sm border bg-stride-dark px-4 pr-12 text-sm text-stride-bone outline-none transition placeholder:text-stride-muted focus:border-stride-lime focus:ring-2 focus:ring-stride-lime/10 ${
                    passwordError
                      ? "border-red-400/80"
                      : password
                        ? "border-stride-lime/50"
                        : "border-white/10"
                  }`}
                  id="password"
                  name="password"
                  required
                  onChange={(event) => {
                    setPassword(event.target.value);
                    if (passwordError) setPasswordError("");
                    if (formMessage) setFormMessage("");
                  }}
                  placeholder="Ingresá tu contraseña"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  aria-invalid={Boolean(passwordError)}
                  aria-describedby={
                    passwordError ? "password-error" : undefined
                  }
                />
                <button
                  aria-label={
                    showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                  }
                  aria-pressed={showPassword}
                  className="absolute inset-y-0 right-0 inline-flex w-12 items-center justify-center text-stride-gray transition hover:text-stride-bone focus-visible:outline-2 focus-visible:outline-stride-lime"
                  onClick={() => setShowPassword((visible) => !visible)}
                  type="button"
                >
                  <EyeIcon visible={showPassword} />
                </button>
              </div>
              {passwordError && (
                <p id="password-error" className="mt-2 text-xs text-red-300">
                  {passwordError}
                </p>
              )}
            </div>

            <div className="flex items-center pt-0.5">
              <label className="group inline-flex cursor-pointer items-center gap-2.5 text-xs text-stride-gray">
                <input
                  checked={rememberMe}
                  className="peer sr-only"
                  onChange={(event) => setRememberMe(event.target.checked)}
                  type="checkbox"
                />
                <span className="flex h-[15px] w-[15px] items-center justify-center rounded-[2px] border border-stride-muted transition peer-checked:border-stride-lime peer-checked:bg-stride-lime peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-stride-lime">
                  <svg
                    aria-hidden="true"
                    className={`h-3 w-3 text-stride-black ${
                      rememberMe ? "block" : "hidden"
                    }`}
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <path
                      d="m3.5 8 3 3 6-6"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="transition group-hover:text-stride-bone">
                  Recordarme
                </span>
              </label>
            </div>

            {formMessage && (
              <p
                aria-live="polite"
                className={`border px-3.5 py-3 text-xs leading-5 ${
                  formMessageType === "error"
                    ? "border-red-300/20 bg-red-300/[0.06] text-red-200"
                    : "border-white/10 bg-stride-dark text-stride-gray"
                }`}
                role={formMessageType === "error" ? "alert" : "status"}
              >
                {formMessage}
              </p>
            )}

            <button
              className="group mt-2 flex h-[54px] w-full items-center justify-center gap-2 rounded-sm bg-stride-lime px-5 text-[11px] font-extrabold tracking-[0.16em] text-stride-black transition duration-200 hover:bg-[#d5ff78] active:scale-[0.99]"
              type="submit"
            >
              INICIAR SESIÓN
              <svg
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
          </form>
{/* 
          <div className="mt-8 border border-white/10 bg-stride-dark/60 p-4">
            <p className="text-[9px] font-bold uppercase tracking-[.18em] text-stride-lime">Accesos de demostración</p>
            <p className="mt-3 text-[11px] text-stride-gray">Administrador: <span className="text-stride-bone">admin@steps.com</span></p>
            <p className="mt-1 text-[11px] text-stride-gray">Contraseña: <span className="text-stride-bone">Admin123!</span></p>
            <div className="my-3 border-t border-white/10" />
            <p className="text-[11px] text-stride-gray">Cliente: <span className="text-stride-bone">cliente@steps.com</span></p>
            <p className="mt-1 text-[11px] text-stride-gray">Contraseña: <span className="text-stride-bone">Cliente123!</span></p>
          </div> */}

          <p className="mt-7 text-center text-xs text-stride-gray">
            ¿Todavía no tenés cuenta?{" "}
            <button
              className="font-semibold text-stride-lime underline decoration-stride-lime/40 underline-offset-4 transition hover:text-[#d5ff78]"
              onClick={() => {
                setFormMessageType("info");
                setFormMessage(
                  "La creación de cuentas estará disponible próximamente.",
                );
              }}
              type="button"
            >
              Crear cuenta
            </button>
          </p>

          <div className="mt-12 flex items-center justify-center gap-3 text-[9px] font-medium uppercase tracking-[0.22em] text-stride-muted lg:mt-14">
            <span className="h-px w-8 bg-white/10" />
            MÁS ALLÁ DE TUS LÍMITES.
            <span className="h-px w-8 bg-white/10" />
          </div>
        </div>
      </section>
    </main>
  );
}

export default Login;
