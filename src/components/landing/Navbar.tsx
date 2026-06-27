import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#servicios", label: "Servicios" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#proceso", label: "Proceso" },
  { href: "#contacto", label: "Contacto" },
];

const WA_URL =
  "https://wa.me/51982297495?text=Hola%20InSula%2C%20quisiera%20cotizar%20un%20proyecto%20de%20mobiliario.";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[oklch(0.2_0.012_60/0.95)] backdrop-blur-md shadow-[0_4px_30px_-10px_oklch(0_0_0/0.4)]"
          : "bg-[oklch(0.2_0.012_60/0.85)] backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 lg:px-10">
        <a href="#inicio" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-[var(--copper)]/50 bg-[var(--ivory)]/5 font-display text-lg text-[var(--copper)] ring-1 ring-[var(--copper)]/30">In</div>
          <span className="font-display text-xl text-[var(--ivory)] tracking-wide">
            InSula
            <span className="ml-2 hidden text-[10px] uppercase tracking-[0.3em] text-[var(--copper)] sm:inline">
              Diseño & Mobiliario
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-[var(--ivory)]/80 transition-colors hover:text-[var(--copper)]"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href={WA_URL}
          target="_blank"
          rel="noreferrer"
          className="hidden rounded-sm border border-[var(--copper)] bg-[var(--copper)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ivory)] transition-all hover:bg-transparent hover:text-[var(--copper)] lg:inline-flex"
        >
          Cotizar ahora
        </a>

        <button
          aria-label="Menu"
          className="text-[var(--ivory)] lg:hidden"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[oklch(0.2_0.012_60/0.98)] lg:hidden">
          <div className="flex flex-col gap-1 px-6 py-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-sm px-3 py-3 text-sm text-[var(--ivory)]/90 hover:bg-white/5"
              >
                {l.label}
              </a>
            ))}
            <a
              href={WA_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-2 rounded-sm bg-[var(--copper)] px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ivory)]"
            >
              Cotizar ahora
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export { WA_URL };