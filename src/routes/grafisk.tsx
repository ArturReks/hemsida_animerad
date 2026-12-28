import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { z } from "zod";

import { galleryImages } from "@/assets/media";
import { Lightbox } from "@/components/portfolio/Lightbox";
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

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const visible = galleryImages.filter((img) => filter === "alla" || img.category === filter);
  const count = visible.length;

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
    }, 150);
  }

  const shift = useCallback(
    (dir: number) => setLightIndex((i) => (i === null ? i : (i + dir + count) % count)),
    [count],
  );
  const close = useCallback(() => setLightIndex(null), []);

  return (
    <div className="ar gallery-page">
      <SiteNav />

      <div className="page-header">
        <div>
          <span className="mono">Archive — Visual Work</span>
          <h1 className="display">Photo &amp; Design</h1>
          <p>Photography · Graphic design · Art direction</p>
        </div>
        <div className="filters" role="group" aria-label="Filter works">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              className={f.value === filter ? "filter-btn active" : "filter-btn"}
              aria-pressed={f.value === filter}
              onClick={() => setFilter(f.value)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <main className="gallery" style={{ opacity: fading ? 0 : 1 }}>
        {visible.map((img, i) => {
          const tag = (img.category === "grafisk" ? "GD." : "PH.") + String(i + 1).padStart(2, "0");
          return (
            <button
              type="button"
              className="g-item"
              key={img.thumb}
              aria-label={`Open ${tag}`}
              onClick={() => setLightIndex(i)}
            >
              <span className="g-idx">{tag}</span>
              <img
                src={img.thumb}
                alt={img.category === "grafisk" ? `Graphic design work ${tag}` : `Photograph ${tag}`}
                width={img.width}
                height={img.height}
                {...(i === 0 ? { fetchPriority: "high" as const } : i < 3 ? {} : { loading: "lazy" as const })}
              />
            </button>
          );
        })}
      </main>

      <footer className="light">
        <div>{count} works</div>
        <div>
          <Link to="/">← Back to portfolio</Link>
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
