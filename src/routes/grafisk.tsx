import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { z } from "zod";

import { galleryImages } from "@/assets/media";
import { Lightbox } from "@/components/portfolio/Lightbox";
import { Atmosphere, Duo, Lines, useSiteMotion } from "@/components/portfolio/Motion";
import { SiteNav } from "@/components/portfolio/SiteNav";

const TITLE = "Photo & Design — Artur Rekstad";
const DESCRIPTION =
  "Photography, graphic design and art direction by Artur Rekstad — an archive of visual work.";

type Filter = "alla" | "foto" | "grafisk";
const FILTERS: { value: Filter; label: string }[] = [
  { value: "alla", label: "All" },
  { value: "foto", label: "Photo" },
  { value: "grafisk", label: "Graphic Design" },
];

export const Route = createFileRoute("/grafisk")({
  validateSearch: z.object({ filter: z.string().optional() }),
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const filter: Filter = search.filter === "foto" || search.filter === "grafisk" ? search.filter : "alla";
  const [fading, setFading] = useState(false);
  const [lightIndex, setLightIndex] = useState<number | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ref = useSiteMotion(filter);
  const background = useRef<HTMLDivElement>(null);

  function moveBackground(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = background.current;
    if (!el) return;
    el.style.setProperty("--bg-x", `${e.clientX}px`);
    el.style.setProperty("--bg-y", `${e.clientY}px`);
    el.style.setProperty("--bg-active", "1");
    e.currentTarget.style.setProperty("--bg-dx", `${(e.clientX / window.innerWidth - 0.5) * 45}px`);
    e.currentTarget.style.setProperty("--bg-dy", `${(e.clientY / window.innerHeight - 0.5) * 35}px`);
  }

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const visible = galleryImages.filter((img) => filter === "alla" || img.category === filter);
  const count = visible.length;
  const counts: Record<Filter, number> = {
    alla: galleryImages.length,
    foto: galleryImages.filter((g) => g.category === "foto").length,
    grafisk: galleryImages.filter((g) => g.category === "grafisk").length,
  };

  function setFilter(next: Filter) {
    if (next === filter) return;
    setFading(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      void navigate({
        to: ".",
        search: next === "alla" ? {} : { filter: next },
        replace: true,
        resetScroll: false,
      });
      setFading(false);
    }, 200);
  }

  const shift = useCallback(
    (dir: number) => setLightIndex((i) => (i === null ? i : (i + dir + count) % count)),
    [count],
  );
  const close = useCallback(() => setLightIndex(null), []);

  return (
    <div className="ar archive-page" ref={ref} onPointerMove={moveBackground} onPointerLeave={() => background.current?.style.setProperty("--bg-active", "0")}>
      <div className="archive-field" ref={background} aria-hidden="true"><div className="archive-field-dots" /></div>
      <Atmosphere />
      <SiteNav />

      <header className="g-hero" data-p="">
        <div className="orb dots plx" aria-hidden="true" />
        <div className="g-masthead label">
          <Link to="/" viewTransition>Artur Rekstad / Portfolio</Link>
          <span>04 — Visual archive</span>
        </div>
        <Lines
          as="h1"
          className="display"
          label="Photo & Design"
          lines={[
            "Photo",
            <>
              <em>&amp;</em> Design
            </>,
          ]}
        />
        <div className="g-edition label"><span>Image, type &amp; composition</span><span>{galleryImages.length} works / An ongoing collection</span></div>
        <div className="g-bar">
          <p>Photography · Graphic design · Art direction</p>
          <div className="filters" role="group" aria-label="Filter works">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                className={f.value === filter ? "filter-btn active" : "filter-btn"}
                aria-pressed={f.value === filter}
                aria-label={f.label}
                onClick={() => setFilter(f.value)}
              >
                {f.label}
                <sup aria-hidden="true">{counts[f.value]}</sup>
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="g-sheet" aria-label="Visual archive">
      <div className="g-sheet-head label"><span>{filter === "alla" ? "The collection" : filter === "foto" ? "Photography" : "Graphic design"}</span><span>Hover to develop · Click to inspect</span></div>
      <div className="gallery" style={{ opacity: fading ? 0 : 1 }}>
        {visible.map((img, i) => {
          const tag = (img.category === "grafisk" ? "GD." : "PH.") + String(galleryImages.filter((g) => g.category === img.category).indexOf(img) + 1).padStart(2, "0");
          return (
            <button
              type="button"
              className={`g-item ${img.category === "grafisk" ? "g-graphic" : "g-photo"}`}
              key={`${filter}-${img.thumb}`}
              aria-label={`Open ${tag}`}
              data-cursor="View"
              onClick={() => setLightIndex(i)}
            >
              <span className="g-mount">
              <Duo
                src={img.full}
                alt={img.category === "grafisk" ? `Graphic design work ${tag}` : `Photograph ${tag}`}
                mode="hover"
                tactile
                reveal="clip"
                eager={i === 0}
                width={img.width}
                height={img.height}
                style={{ "--ar": `${img.width} / ${img.height}` } as CSSProperties}
              />
              <span className="g-inspect label" aria-hidden="true">Inspect ↗</span>
              </span>
              <span className="g-idx label">
                <b>{tag}</b>
                <span className="dim">{img.category === "grafisk" ? "Graphic design" : "Photography"}</span>
              </span>
            </button>
          );
        })}
      </div>
      </main>

      <footer className="g-foot label">
        <div>{count} works</div>
        <div>
          <Link to="/" viewTransition>
            ← Back to portfolio
          </Link>
        </div>
      </footer>

      {lightIndex !== null ? (
        <Lightbox
          images={visible.map((v) => v.full)}
          index={lightIndex}
          caption={`${lightIndex + 1} / ${count}`}
          onShift={shift}
          onClose={close}
        />
      ) : null}
    </div>
  );
}
