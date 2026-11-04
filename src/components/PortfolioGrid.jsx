"use client";
import * as React from "react";
import Image from "next/image";
import "../styles/portfolio-page.css";

// `bg` es el tono claro del área; se aplica al fondo de la sección al pasar el cursor.
// Los proyectos de desarrollo web llevan `href` y se vuelven enlaces.
const AREAS = {
  redes: { label: "Redes sociales", bg: "#FFFBA6" },
  talleres: { label: "Talleres", bg: "#FFC2C2" },
  software: { label: "Desarrollo web", bg: "#C9C9FF" },
  consultoria: { label: "Consultoría", bg: "#DADADA" },
  diseno: { label: "Diseño gráfico", bg: "#FFFBA6" },
};

const projects = [
  { area: "software", name: "Sealpool", src: "/portfolio/sealpool.webp", w: 1222, h: 387, href: "https://www.sealpool.com.mx", logo: true },
  { area: "software", name: "ISA'S Contenedores", src: "/portfolio/isas-contenedores.webp", w: 1286, h: 526, href: "https://contenedoresisas.com", logo: true },
  { area: "software", name: "Técnicos en Capacitación y Extintores", src: "/portfolio/extintores.webp", w: 1024, h: 1024, href: "https://www.extintorestcelapaz.com", logo: true },
  { area: "software", name: "SIMAC", src: "/portfolio/simac.png", w: 1234, h: 1274, href: "https://simac.tech", logo: true },
  { area: "software", name: "Sun Baja Experience", src: "/portfolio/sun-baja-experience.png", w: 600, h: 192, href: "https://www.salysoltours.com/es", logo: true },
  { area: "talleres", name: "Taller de Inteligencia Artificial", src: "/talleres/ia.jpg", w: 1800, h: 1800, href: "/talleres-capacitacion" },
  { area: "talleres", name: "Taller de Redes Sociales y Marketing Digital", src: "/talleres/marketing.jpg", w: 1800, h: 1800, href: "/talleres-capacitacion" },
  { area: "talleres", name: "Taller de Estoicismo", src: "/talleres/estoicismo.jpg", w: 1800, h: 1800, href: "/talleres-capacitacion" },
  { area: "talleres", name: "Taller de Ventas", src: "/talleres/ventas.jpg", w: 1800, h: 1800, href: "/talleres-capacitacion" },
];

const ORDER = ["software", "talleres"];

export default function PortfolioGrid() {
  const [bg, setBg] = React.useState(null);
  const [cursor, setCursor] = React.useState(null);
  const [filter, setFilter] = React.useState(null);

  // El hero vive fuera de este componente: comparte el color por variable en :root.
  React.useEffect(() => {
    const root = document.documentElement;
    if (bg) root.style.setProperty("--portfolio-bg", bg);
    else root.style.removeProperty("--portfolio-bg");
    return () => root.style.removeProperty("--portfolio-bg");
  }, [bg]);

  const onMove =(e, link) =>
    setCursor(link ? { x: e.clientX, y: e.clientY } : null);

  const visible = filter ? ORDER.filter((k) => k === filter) : ORDER;

  const renderCard = (p) => {
    const area = AREAS[p.area];
    const card = (
      <>
        <Image
          src={p.src}
          alt={p.name}
          width={p.w}
          height={p.h}
          sizes="(max-width: 860px) 100vw, 33vw"
        />
        <span className="portfolio-tag">
          {filter === null ? `${p.name} · ${area.label}` : p.name}
        </span>
      </>
    );
    const common = {
      className: `portfolio-card ${p.href ? "is-link" : ""} ${p.logo ? "is-logo" : ""}`,
      onMouseEnter: () => setBg(area.bg),
      onMouseLeave: () => {
        setBg(null);
        setCursor(null);
      },
      onMouseMove: (e) => onMove(e, !!p.href),
    };
    return p.href ? (
      <a key={p.name} href={p.href} {...(p.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...common}>
        {card}
      </a>
    ) : (
      <div key={p.name} {...common}>
        {card}
      </div>
    );
  };

  return (
    <section id="casos" className="portfolio">
      {ORDER.length > 1 && (
      <p className="portfolio-hint">
        Presiona una categoría para ver solo los proyectos que te interesan.
      </p>
      )}
      {ORDER.length > 1 && (
      <nav className="portfolio-filters" aria-label="Categorías del portafolio">
        <button
          type="button"
          className={`portfolio-chip ${filter === null ? "is-active" : ""}`}
          aria-pressed={filter === null}
          onClick={() => setFilter(null)}
        >
          Todos
        </button>
        {ORDER.map((k) => (
          <button
            key={k}
            type="button"
            className={`portfolio-chip ${filter === k ? "is-active" : ""}`}
            aria-pressed={filter === k}
            style={{ "--chip-bg": AREAS[k].bg }}
            onClick={() => setFilter(k)}
          >
            {AREAS[k].label}
          </button>
        ))}
      </nav>
      )}
      {filter === null && (
        <div className="portfolio-group">
          <div className="portfolio-grid">{projects.map(renderCard)}</div>
        </div>
      )}
      {filter !== null && visible.map((k) => {
        const items = projects.filter((p) => p.area === k);
        if (!items.length) return null;
        return (
          <div key={k} className="portfolio-group">
            <h2 className="portfolio-group-title">
              {AREAS[k].label}
            </h2>
            <div className="portfolio-grid">{items.map(renderCard)}</div>
          </div>
        );
      })}
      <span
        className={`portfolio-cursor ${cursor ? "is-on" : ""}`}
        style={cursor ? { left: cursor.x, top: cursor.y } : undefined}
        aria-hidden="true"
      >
        {"Ver ↗"}
      </span>
    </section>
  );
}
