import { useState } from "react";
import {
  ChefHat,
  Shirt,
  Tv,
  Sofa,
  UtensilsCrossed,
  Armchair,
  Briefcase,
  Boxes,
  Ruler,
  Hammer,
  Wrench,
  ArrowRight,
  MessageCircle,
  Instagram,
  Mail,
  Phone,
  Quote,
  Sparkles,
  Plus,
  Minus,
} from "lucide-react";
import { Navbar, WA_URL } from "@/components/landing/Navbar";
import { Reveal } from "@/components/landing/Reveal";
import hero from "@/assets/hero-interior.jpg";
import projKitchen from "@/assets/project-kitchen.jpg";
import projCloset from "@/assets/project-closet.jpg";
import projTv from "@/assets/project-tv.jpg";
import projSala from "@/assets/project-sala.jpg";
import projOffice from "@/assets/project-office.jpg";
import projBedroom from "@/assets/project-bedroom.jpg";
import projIsland from "@/assets/project-island.jpg";
import beforeAfter from "@/assets/before-after.jpg";
import ctaImg from "@/assets/cta-interior.jpg";

const services = [
  { icon: ChefHat, title: "Cocinas integrales", desc: "Diseño funcional con almacenamiento inteligente y acabados premium.", img: projKitchen },
  { icon: Shirt, title: "Closets a medida", desc: "Organización pensada para tu rutina, con módulos y luces integradas.", img: projCloset },
  { icon: Tv, title: "Centros de entretenimiento", desc: "Murales en madera que integran TV, sonido y decoración.", img: projTv },
  { icon: Sofa, title: "Muebles de TV", desc: "Piezas modernas, ligeras y resistentes, hechas a tu medida.", img: projTv },
  { icon: UtensilsCrossed, title: "Islas y penínsulas de cocina", desc: "Mayor espacio social y de trabajo en tu cocina.", img: projIsland },
  { icon: Armchair, title: "Muebles para sala", desc: "Sofás, racks y mesas con líneas minimalistas y materiales nobles.", img: projSala },
  { icon: Briefcase, title: "Home office", desc: "Escritorios y estanterías diseñados para máxima productividad.", img: projOffice },
  { icon: Boxes, title: "Mobiliario multifuncional", desc: "Soluciones inteligentes para espacios reducidos.", img: projBedroom },
];

const projects = [
  { name: "Cocina Mirador", category: "cocinas", type: "Cocina integral", desc: "Cocina en U con isla central y acabados en roble natural.", img: projKitchen },
  { name: "Closet Lima Polo", category: "closets", type: "Walk-in closet", desc: "Walk-in con iluminación LED y cajones a medida.", img: projCloset },
  { name: "Mural Larcomar", category: "tv", type: "Centro de entretenimiento", desc: "Mural de madera con TV integrado y estantería oculta.", img: projTv },
  { name: "Sala Magdalena", category: "salas", type: "Sala social", desc: "Sala minimalista con mobiliario blanco y maderas cálidas.", img: projSala },
  { name: "Estudio Barranco", category: "office", type: "Home office", desc: "Home office con estantería de pared y escritorio amplio.", img: projOffice },
  { name: "Cocina Surco", category: "cocinas", type: "Cocina + península", desc: "Cocina abierta con península y desayunador integrado.", img: projIsland },
  { name: "Suite San Isidro", category: "salas", type: "Dormitorio principal", desc: "Cabecero en madera con veladores flotantes a medida.", img: projBedroom },
  { name: "TV Wall Miraflores", category: "tv", type: "Mueble de TV", desc: "Mueble de TV bajo, ligero y con almacenamiento oculto.", img: projTv },
];

const categories = [
  { id: "all", label: "Todos" },
  { id: "cocinas", label: "Cocinas" },
  { id: "closets", label: "Closets" },
  { id: "salas", label: "Salas" },
  { id: "tv", label: "TV" },
  { id: "office", label: "Home Office" },
];

const steps = [
  { n: "01", title: "Contacto inicial", desc: "Escríbenos por WhatsApp y conversemos sobre tu proyecto." },
  { n: "02", title: "Revisión del espacio", desc: "Visitamos y medimos tu ambiente para conocer cada detalle." },
  { n: "03", title: "Diseño y propuesta", desc: "Te entregamos render 3D y propuesta de materiales." },
  { n: "04", title: "Cotización", desc: "Cotización transparente, sin sorpresas ni costos ocultos." },
  { n: "05", title: "Fabricación", desc: "Producción en taller con control de calidad en cada etapa." },
  { n: "06", title: "Instalación final", desc: "Instalamos en tu espacio con acabados impecables." },
];

const testimonios = [
  { name: "Carolina Rivas", role: "San Isidro", text: "El mueble quedó exactamente como lo imaginamos. Muy buen acabado y puntualidad." },
  { name: "Diego Morales", role: "Miraflores", text: "Nos ayudaron a aprovechar mejor el espacio de nuestro departamento." },
  { name: "Andrea Salcedo", role: "La Molina", text: "La cocina quedó moderna, funcional y muy elegante. Repetiríamos sin dudar." },
];

const faqs = [
  { q: "¿Realizan muebles a medida?", a: "Sí. Todos nuestros muebles se diseñan y fabrican a medida según tu espacio, estilo y necesidades." },
  { q: "¿Cuánto demora un proyecto?", a: "Depende del alcance. Un proyecto promedio toma entre 3 y 6 semanas desde el diseño hasta la instalación." },
  { q: "¿Trabajan con instalación incluida?", a: "Sí, todos nuestros proyectos incluyen instalación profesional realizada por nuestro propio equipo." },
  { q: "¿Puedo solicitar una cotización por WhatsApp?", a: "Por supuesto. Escríbenos por WhatsApp con fotos o medidas y te enviamos una propuesta personalizada." },
  { q: "¿Realizan diseño personalizado según mi espacio?", a: "Sí. Visitamos tu ambiente, tomamos medidas y diseñamos en 3D antes de fabricar." },
  { q: "¿Qué tipo de ambientes trabajan?", a: "Cocinas, closets, salas, dormitorios, TV, home office y mobiliario multifuncional para hogares y departamentos." },
];

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <Nosotros />
      <Servicios />
      <Proyectos />
      <Valor />
      <Proceso />
      <BeforeAfter />
      <Testimonios />
      <Faq />
      <CtaFinal />
      <Footer />
      <FloatingWhatsapp />
    </div>
  );
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.35em] text-[var(--copper)]">
      <span className="h-px w-8 bg-[var(--copper)]" />
      {children}
    </span>
  );
}

function Hero() {
  return (
    <section id="inicio" className="relative isolate min-h-[100svh] overflow-hidden">
      <img
        src={hero}
        alt="Interior con mobiliario a medida"
        width={1920}
        height={1280}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.65) 60%, rgba(0,0,0,0.78) 100%)",
        }}
      />
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-6 pt-32 pb-20 lg:px-10">
        <Reveal>
          <div className="text-[var(--copper)]">
            <Eyebrow>Diseño y mobiliario a medida</Eyebrow>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <h1 className="mt-6 max-w-4xl font-display text-5xl font-light leading-[1.05] text-[var(--ivory)] sm:text-6xl lg:text-7xl">
            Diseñamos y fabricamos mobiliario que{" "}
            <em className="italic text-[var(--copper)]">transforma espacios</em>.
          </h1>
        </Reveal>
        <Reveal delay={300}>
          <p className="mt-8 max-w-2xl text-lg text-[var(--ivory)]/85">
            Muebles a medida con diseño, funcionalidad y acabados pensados para
            cada ambiente.
          </p>
        </Reveal>
        <Reveal delay={450}>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={WA_URL}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-3 rounded-sm bg-[var(--copper)] px-7 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--ivory)] shadow-[0_20px_40px_-15px_oklch(0.62_0.09_55/0.6)] transition-all hover:-translate-y-0.5 hover:bg-[oklch(0.55_0.1_55)]"
            >
              <MessageCircle size={16} />
              Cotizar por WhatsApp
            </a>
            <a
              href="#proyectos"
              className="group inline-flex items-center gap-3 rounded-sm border border-[var(--ivory)]/40 px-7 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--ivory)] transition-all hover:border-[var(--ivory)] hover:bg-white/5"
            >
              Ver proyectos
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
        <Reveal delay={650}>
          <p className="mt-12 max-w-xl border-l-2 border-[var(--copper)] pl-4 text-sm italic text-[var(--ivory)]/70">
            Mobiliario personalizado para hogares, departamentos y proyectos
            residenciales.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Nosotros() {
  const pilares = [
    { icon: Ruler, title: "Diseño personalizado" },
    { icon: Hammer, title: "Fabricación a medida" },
    { icon: Wrench, title: "Instalación profesional" },
  ];
  return (
    <section id="nosotros" className="bg-background py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:px-10">
        <Reveal>
          <div>
            <Eyebrow>Sobre nosotros</Eyebrow>
            <h2 className="mt-6 font-display text-4xl font-light leading-tight text-foreground sm:text-5xl">
              Diseño, precisión y mobiliario{" "}
              <em className="italic text-[var(--wood-dark)]">hecho a medida</em>.
            </h2>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground">
              InSula Diseño y Mobiliario crea soluciones personalizadas para
              transformar ambientes en espacios funcionales, modernos y
              elegantes. Cada proyecto nace desde las necesidades del cliente,
              cuidando el diseño, los materiales, los acabados y la instalación
              final.
            </p>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <div className="grid gap-6">
            {pilares.map((p, i) => (
              <div
                key={p.title}
                className="group flex items-center gap-6 border-b border-border pb-6 transition-all"
              >
                <div className="flex h-16 w-16 shrink-0 items-center justify-center border border-[var(--copper)]/40 text-[var(--copper)] transition-all group-hover:bg-[var(--copper)] group-hover:text-[var(--ivory)]">
                  <p.icon size={24} />
                </div>
                <div className="min-w-0">
                  <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                    0{i + 1}
                  </div>
                  <h3 className="mt-1 font-display text-2xl text-foreground">
                    {p.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Servicios() {
  return (
    <section id="servicios" className="bg-[var(--beige)]/40 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="max-w-2xl">
            <Eyebrow>Servicios</Eyebrow>
            <h2 className="mt-6 font-display text-4xl font-light leading-tight text-foreground sm:text-5xl">
              Mobiliario para cada{" "}
              <em className="italic text-[var(--wood-dark)]">ambiente</em>.
            </h2>
          </div>
        </Reveal>
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 60}>
              <article className="group flex h-full flex-col overflow-hidden border border-border bg-card transition-all hover:-translate-y-1 hover:border-[var(--copper)]/50 hover:shadow-[var(--shadow-elegant)]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={s.img}
                    alt={s.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                  />
                  <div className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center bg-[var(--ivory)] text-[var(--charcoal)]">
                    <s.icon size={18} />
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <h3 className="font-display text-xl text-foreground">{s.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Proyectos() {
  const [filter, setFilter] = useState("all");
  const filtered =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);
  return (
    <section id="proyectos" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <Eyebrow>Proyectos</Eyebrow>
              <h2 className="mt-6 font-display text-4xl font-light leading-tight sm:text-5xl">
                Portafolio de{" "}
                <em className="italic text-[var(--wood-dark)]">ambientes</em>{" "}
                realizados.
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setFilter(c.id)}
                  className={`rounded-sm border px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition-all ${
                    filter === c.id
                      ? "border-[var(--charcoal)] bg-[var(--charcoal)] text-[var(--ivory)]"
                      : "border-border text-muted-foreground hover:border-[var(--copper)] hover:text-[var(--copper)]"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
            <Reveal key={p.name} delay={i * 60}>
              <article className="group relative overflow-hidden bg-card">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-[var(--ivory)]">
                    <div className="text-[10px] uppercase tracking-[0.3em] text-[var(--copper)]">
                      {p.type}
                    </div>
                    <h3 className="mt-2 font-display text-2xl">{p.name}</h3>
                    <p className="mt-2 text-sm text-[var(--ivory)]/80">{p.desc}</p>
                    <button className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--copper)] transition-all hover:gap-3">
                      Ver detalle <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Valor() {
  const items = [
    "Aprovechamiento inteligente del espacio",
    "Diseño adaptado a tu estilo de vida",
    "Acabados modernos y duraderos",
    "Acompañamiento desde la idea hasta la instalación",
  ];
  return (
    <section className="relative isolate overflow-hidden bg-[var(--charcoal)] py-24 text-[var(--ivory)] lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-[1.1fr_1fr] lg:px-10">
        <Reveal>
          <div>
            <Eyebrow>Propuesta de valor</Eyebrow>
            <h2 className="mt-6 font-display text-4xl font-light leading-tight sm:text-5xl">
              No solo fabricamos muebles, creamos{" "}
              <em className="italic text-[var(--copper)]">espacios que se sienten tuyos</em>.
            </h2>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <ul className="grid gap-5">
            {items.map((t, i) => (
              <li
                key={t}
                className="flex items-start gap-4 border-l border-[var(--copper)]/40 pl-5"
              >
                <span className="font-display text-2xl text-[var(--copper)]">
                  0{i + 1}
                </span>
                <p className="pt-1 text-lg leading-relaxed">{t}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function Proceso() {
  return (
    <section id="proceso" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="max-w-2xl">
            <Eyebrow>Proceso</Eyebrow>
            <h2 className="mt-6 font-display text-4xl font-light leading-tight sm:text-5xl">
              De la idea a tu hogar en{" "}
              <em className="italic text-[var(--wood-dark)]">6 pasos</em>.
            </h2>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 80}>
              <div className="group relative h-full bg-card p-8 transition-colors hover:bg-[var(--beige)]/40">
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-5xl font-light text-[var(--copper)]">
                    {s.n}
                  </span>
                  <span className="h-px flex-1 bg-border" />
                </div>
                <h3 className="mt-6 font-display text-2xl">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {s.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function BeforeAfter() {
  return (
    <section className="bg-[var(--beige)]/40 py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-center lg:px-10">
        <Reveal>
          <div>
            <Eyebrow>Antes y después</Eyebrow>
            <h2 className="mt-6 font-display text-4xl font-light leading-tight sm:text-5xl">
              Cada ambiente tiene{" "}
              <em className="italic text-[var(--wood-dark)]">potencial</em>.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              Nosotros lo convertimos en diseño funcional. Espacios mejor
              aprovechados, ordenados y con personalidad propia.
            </p>
            <a
              href={WA_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-sm bg-[var(--charcoal)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--ivory)] transition-all hover:bg-[var(--copper)]"
            >
              <Sparkles size={14} /> Renovar mi espacio
            </a>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <div className="overflow-hidden border border-border shadow-[var(--shadow-elegant)]">
            <img
              src={beforeAfter}
              alt="Antes y después de un proyecto"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Testimonios() {
  return (
    <section className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="max-w-2xl">
            <Eyebrow>Testimonios</Eyebrow>
            <h2 className="mt-6 font-display text-4xl font-light leading-tight sm:text-5xl">
              Clientes que confiaron en{" "}
              <em className="italic text-[var(--wood-dark)]">InSula</em>.
            </h2>
          </div>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonios.map((t, i) => (
            <Reveal key={t.name} delay={i * 100}>
              <figure className="flex h-full flex-col gap-6 border border-border bg-card p-8">
                <Quote className="text-[var(--copper)]" size={28} />
                <blockquote className="font-display text-xl leading-snug text-foreground">
                  “{t.text}”
                </blockquote>
                <figcaption className="mt-auto border-t border-border pt-4 text-sm">
                  <div className="font-semibold text-foreground">{t.name}</div>
                  <div className="text-muted-foreground">{t.role}</div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="bg-[var(--beige)]/40 py-24 lg:py-32">
      <div className="mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-[1fr_1.4fr] lg:px-10">
        <Reveal>
          <div>
            <Eyebrow>Preguntas frecuentes</Eyebrow>
            <h2 className="mt-6 font-display text-4xl font-light leading-tight sm:text-5xl">
              Lo que más nos{" "}
              <em className="italic text-[var(--wood-dark)]">preguntan</em>.
            </h2>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <div className="divide-y divide-border border-y border-border">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <button
                  key={f.q}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-start justify-between gap-6 py-6 text-left transition-colors hover:text-[var(--copper)]"
                >
                  <div className="min-w-0 flex-1">
                    <div className="font-display text-lg sm:text-xl">{f.q}</div>
                    <div
                      className={`grid overflow-hidden transition-all duration-500 ${
                        isOpen
                          ? "mt-3 grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="min-h-0">
                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {f.a}
                        </p>
                      </div>
                    </div>
                  </div>
                  <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center border border-border text-foreground">
                    {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function CtaFinal() {
  return (
    <section id="contacto" className="relative isolate overflow-hidden">
      <img
        src={ctaImg}
        alt="Interior moderno"
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(120deg, rgba(0,0,0,0.85), rgba(0,0,0,0.55))",
        }}
      />
      <div className="relative mx-auto max-w-4xl px-6 py-28 text-center text-[var(--ivory)] lg:py-36">
        <Reveal>
          <Eyebrow>Cotiza tu proyecto</Eyebrow>
          <h2 className="mt-6 font-display text-4xl font-light leading-tight sm:text-5xl lg:text-6xl">
            Transformemos tu espacio con mobiliario{" "}
            <em className="italic text-[var(--copper)]">hecho a medida</em>.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base text-[var(--ivory)]/80">
            Cuéntanos qué ambiente deseas renovar y recibe una propuesta
            personalizada.
          </p>
          <a
            href={WA_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-flex items-center gap-3 rounded-sm bg-[var(--copper)] px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[var(--ivory)] shadow-[0_30px_60px_-20px_oklch(0.62_0.09_55/0.7)] transition-all hover:-translate-y-0.5"
          >
            <MessageCircle size={16} /> Cotizar por WhatsApp
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[var(--charcoal)] text-[var(--ivory)]">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-4 lg:px-10">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-[var(--copper)]/50 bg-[var(--ivory)]/5 font-display text-lg text-[var(--copper)]">In</div>
            <span className="font-display text-xl">InSula</span>
          </div>
          <p className="mt-5 max-w-sm text-sm text-[var(--ivory)]/70">
            Diseño y fabricación de mobiliario personalizado.
          </p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-[var(--copper)]">
            Menú
          </div>
          <ul className="mt-4 space-y-2 text-sm text-[var(--ivory)]/80">
            <li><a href="#inicio" className="hover:text-[var(--copper)]">Inicio</a></li>
            <li><a href="#nosotros" className="hover:text-[var(--copper)]">Nosotros</a></li>
            <li><a href="#servicios" className="hover:text-[var(--copper)]">Servicios</a></li>
            <li><a href="#proyectos" className="hover:text-[var(--copper)]">Proyectos</a></li>
            <li><a href="#proceso" className="hover:text-[var(--copper)]">Proceso</a></li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-[var(--copper)]">
            Contacto
          </div>
          <ul className="mt-4 space-y-3 text-sm text-[var(--ivory)]/80">
            <li>
              <a href={WA_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-[var(--copper)]">
                <Phone size={14} /> WhatsApp
              </a>
            </li>
            <li>
              <a href="mailto:hola@insula.pe" className="inline-flex items-center gap-2 hover:text-[var(--copper)]">
                <Mail size={14} /> hola@insula.pe
              </a>
            </li>
            <li>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-[var(--copper)]">
                <Instagram size={14} /> Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-[var(--ivory)]/50 sm:flex-row lg:px-10">
          <span>© {new Date().getFullYear()} InSula Diseño y Mobiliario. Todos los derechos reservados.</span>
          <span>Diseño y fabricación de mobiliario personalizado.</span>
        </div>
      </div>
    </footer>
  );
}

function FloatingWhatsapp() {
  return (
    <a
      href={WA_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="Cotizar por WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_20px_40px_-10px_rgba(37,211,102,0.6)] transition-transform hover:scale-110"
    >
      <MessageCircle size={26} />
    </a>
  );
}
