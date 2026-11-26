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
  lonas: { label: "Impresiones", bg: "#FFC2C2" },
};

const projects = [
  { area: "software", name: "Sealpool", src: "/portfolio/sealpool.webp", w: 1222, h: 387, href: "https://www.sealpool.com.mx", logo: true },
  { area: "software", name: "ISA'S Contenedores", src: "/portfolio/isas-contenedores.webp", w: 1286, h: 526, href: "https://contenedoresisas.com", logo: true },
  { area: "software", name: "Técnicos en Capacitación y Extintores", src: "/portfolio/extintores.webp", w: 1024, h: 1024, href: "https://www.extintorestcelapaz.com", logo: true },
  { area: "software", name: "SIMAC", src: "/portfolio/simac.webp", w: 1234, h: 1274, href: "https://simac.tech", logo: true },
  { area: "software", name: "Sun Baja Experience", src: "/portfolio/sun-baja-experience.webp", w: 600, h: 192, href: "https://www.salysoltours.com/es", logo: true },
  // Proyectos con `gallery`: al presionar se abre el visor con todas sus fotos.
  // La primera foto es la portada. Fotos en /public/portfolio/lonas/.
  {
    area: "lonas", name: "Rancho Cerralvo", client: "Tequila Rancho Cerralvo",
    cover: { src: "/portfolio/rancho-cerralvo.webp", w: 2332, h: 2400 }, // logo en la cuadrícula; las fotos solo en el visor
    gallery: [
      { src: "/portfolio/lonas/cerralvo_1.webp", w: 954, h: 2400 },
      { src: "/portfolio/lonas/cerralvo_2.webp", w: 954, h: 2400 },
      { src: "/portfolio/lonas/cerralvo_3.webp", w: 954, h: 2400 },
    ],
  },
  {
    area: "lonas", name: "Dagasi", client: "Papelería Dagasi",
    cover: { src: "/portfolio/dagasi.webp", w: 1536, h: 1024 },
    gallery: [
      { src: "/portfolio/papeleria/dagasi_1.webp", w: 2400, h: 1440 },
      { src: "/portfolio/papeleria/dagasi_2.webp", w: 1440, h: 2400 },
    ],
  },
  {
    area: "lonas", name: "Doña Pily",
    cover: { src: "/portfolio/dona-pily.webp", w: 1254, h: 1254 },
    gallery: [
      { src: "/portfolio/dona-pily/dona-pily_1.webp", w: 1600, h: 2400 },
      { src: "/portfolio/dona-pily/dona-pily_2.webp", w: 2400, h: 604 },
      { src: "/portfolio/dona-pily/dona-pily_3.webp", w: 2400, h: 604 },
      { src: "/portfolio/dona-pily/dona-pily_4.webp", w: 1600, h: 2400 },
      { src: "/portfolio/dona-pily/dona-pily_5.webp", w: 1600, h: 2400 },
    ],
  },
  {
    area: "redes", name: "ABIOSA",
    cover: { src: "/portfolio/abiosa.webp", w: 1200, h: 257 },
    gallery: [
      { src: "/portfolio/abiosa/abiosa_1.webp", w: 1080, h: 1080 },
      { src: "/portfolio/abiosa/abiosa_2.webp", w: 1080, h: 1080 },
      { src: "/portfolio/abiosa/abiosa_3.webp", w: 1080, h: 1080 },
      { src: "/portfolio/abiosa/abiosa_4.webp", w: 1080, h: 1080 },
      { src: "/portfolio/abiosa/abiosa_5.webp", w: 1080, h: 1080 },
      { src: "/portfolio/abiosa/abiosa_6.webp", w: 1600, h: 1600 },
      { src: "/portfolio/abiosa/abiosa_7.webp", w: 1600, h: 1600 },
      { src: "/portfolio/abiosa/abiosa_8.webp", w: 1600, h: 1600 },
      { src: "/portfolio/abiosa/abiosa_9.webp", w: 1600, h: 1600 },
    ],
  },
  {
    area: "redes", name: "Alianza360",
    cover: { src: "/portfolio/alianza360.webp", w: 1200, h: 1044 },
    gallery: [
      { src: "/portfolio/alianza360/alianza360_1.webp", w: 1215, h: 1519 },
      { src: "/portfolio/alianza360/alianza360_2.webp", w: 1200, h: 630 },
    ],
  },
  {
    area: "redes", name: "Laura Chávez Coach",
    cover: { src: "/portfolio/laura-chavez.webp", w: 1200, h: 234 },
    gallery: [
      { src: "/portfolio/laura-chavez/laura-chavez_1.webp", w: 1280, h: 1600 },
      { src: "/portfolio/laura-chavez/laura-chavez_2.webp", w: 1600, h: 900 },
    ],
  },
  {
    area: "redes", name: "Tamales Lupita",
    cover: { src: "/portfolio/tamales-lupita.webp", w: 1200, h: 977 },
    gallery: [
      { src: "/portfolio/tamales-lupita/tamales-lupita_1.webp", w: 1600, h: 1600 },
    ],
  },
];

const ORDER = ["software", "lonas", "redes"];

export default function PortfolioGrid() {
  const [bg, setBg] = React.useState(null);
  const [cursor, setCursor] = React.useState(null);
  const [filter, setFilter] = React.useState(null);
  const [lightbox, setLightbox] = React.useState(null); // { project, index }
  const lastFocus = React.useRef(null);
  const downOnBackdrop = React.useRef(false);

  const openGallery = (project) => {
    lastFocus.current = document.activeElement;
    setLightbox({ project, index: 0 });
  };
  const closeGallery = React.useCallback(() => {
    setLightbox(null);
    lastFocus.current?.focus?.();
  }, []);
  const step = React.useCallback(
    (d) =>
      setLightbox((l) => {
        if (!l) return l;
        const n = l.project.gallery.length;
        return { ...l, index: (l.index + d + n) % n };
      }),
    []
  );

  const isOpen = lightbox !== null;
  React.useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeGallery();
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "ArrowRight") step(1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prev;
    };
  }, [isOpen, step, closeGallery]);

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
    if (p.gallery) {
      const cover = p.cover || p.gallery[0];
      return (
        <button
          key={p.name}
          type="button"
          className={`portfolio-card is-gallery ${p.cover ? "is-logo" : ""}`}
          aria-label={`Ver fotos de ${p.name}`}
          onClick={() => openGallery(p)}
          onMouseEnter={() => setBg(area.bg)}
          onMouseLeave={() => setBg(null)}
        >
          <Image src={cover.src} alt={p.name} width={cover.w} height={cover.h} sizes="(max-width: 860px) 100vw, 33vw" />
          <span className="portfolio-count">{p.gallery.length} {p.gallery.length === 1 ? "foto" : "fotos"}</span>
          <span className="portfolio-zoom" aria-hidden="true"><span>Ver</span></span>
          <span className="portfolio-tag">
            {filter === null ? `${p.name} · ${area.label}` : p.name}
          </span>
        </button>
      );
    }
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
      {lightbox && (() => {
        const { project, index } = lightbox;
        const img = project.gallery[index];
        const many = project.gallery.length > 1;
        return (
          <div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`Galería de ${project.name}`}
            onPointerDown={(e) => {
              downOnBackdrop.current = e.target === e.currentTarget || e.target.classList.contains("lightbox-stage");
            }}
            onClick={(e) => {
              const onBackdrop = e.target === e.currentTarget || e.target.classList.contains("lightbox-stage");
              if (onBackdrop && downOnBackdrop.current) closeGallery();
            }}
          >
            <div className="lightbox-top">
              <div>
                <strong>{project.name}</strong>
                <span>{[project.client, project.size].filter(Boolean).join(" · ")}</span>
              </div>
              <button type="button" className="lightbox-btn" aria-label="Cerrar galería" onClick={closeGallery} autoFocus>✕</button>
            </div>
            <div className="lightbox-stage">
              {many && (
                <button type="button" className="lightbox-btn lightbox-nav is-prev" aria-label="Foto anterior" onClick={() => step(-1)}>←</button>
              )}
              <div className="lightbox-frame">
                <Image key={img.src} src={img.src} alt={img.caption || project.name} width={img.w} height={img.h} sizes="90vw" priority />
              </div>
              {many && (
                <button type="button" className="lightbox-btn lightbox-nav is-next" aria-label="Foto siguiente" onClick={() => step(1)}>→</button>
              )}
            </div>
            <div className="lightbox-bottom">
              <p>{index + 1} / {project.gallery.length}</p>
              <div className="lightbox-thumbs">
                {project.gallery.map((g, i) => (
                  <button
                    key={g.src}
                    type="button"
                    className={`lightbox-thumb ${i === index ? "is-on" : ""}`}
                    aria-label={`Ver foto ${i + 1}`}
                    onClick={() => setLightbox({ project, index: i })}
                  >
                    <Image src={g.src} alt="" width={152} height={112} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        );
      })()}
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
