import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import * as zod from "zod";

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
  validateSearch: zod.object({ filter: zod.string().optional() }),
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
    e.currentTarget.style.setProperty("--bg-dx", `${(e.clientX / window.innerWidth - 0.5) * 120}px`);
    e.currentTarget.style.setProperty("--bg-dy", `${(e.clientY / window.innerHeight - 0.5) * 90}px`);
  }

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const sheet = root.querySelector<HTMLElement>(".g-sheet");
    if (!sheet) return;
    let raf = 0;
    let current = 0;
    let target = 0;
    let running = false;
    const update = () => {
      raf = 0;
      const rect = sheet.getBoundingClientRect();
      const raw = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / (window.innerHeight * 0.52)));
      const eased = raw * raw * (3 - 2 * raw);
      target = eased;
      running = true;
      tick();
    };
    const tick = () => {
      if (!running) return;
      const next = current + (target - current) * 0.16;
      current = Math.abs(target - next) < 0.001 ? target : next;
      root.style.setProperty("--showcase-p", current.toFixed(4));
      if (Math.abs(target - current) > 0.001) {
        raf = requestAnimationFrame(tick);
      } else {
        running = false;
        raf = 0;
      }
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref]);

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
  const photoTitles = [
    "My Favourite Shade of Blue",
    "Held in Light",
    "Blue Distance",
    "Passing Shadow",
    "Still Hours",
    "First Light",
    "After Rain",
    "Far Edge",
    "Between Places",
    "Late Portrait",
    "Jämtd 2025",
  ];

  return (
    <div className="ar archive-page" ref={ref} onPointerMove={moveBackground} onPointerLeave={() => background.current?.style.setProperty("--bg-active", "0")}>
      <div className="archive-field" ref={background} aria-hidden="true"><div className="archive-field-dots" /></div>
      <Atmosphere />
      <SiteNav />

      <header className="g-hero" data-p="">
        <div className="orb dots plx" aria-hidden="true" />
        <div className="g-masthead label">
          <Link to="/" viewTransition>← Portfolio</Link>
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
        <div className="g-bar">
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

      <main className="g-sheet" data-p="" aria-label="Visual archive">
      <div className="gallery" style={{ opacity: fading ? 0 : 1 }}>
        {visible.map((img, i) => {
          const photoIndex = galleryImages.filter((g) => g.category === "foto").indexOf(img);
          const title = img.category === "grafisk"
            ? "Chalmers Promotion 2026"
            : photoTitles[photoIndex] ?? `Photography ${String(photoIndex + 1).padStart(2, "0")}`;
          return (
            <button
              type="button"
              className={`g-item ${img.category === "grafisk" ? "g-graphic" : "g-photo"}`}
              key={`${filter}-${img.thumb}`}
              aria-label={`Open ${title}`}
              onClick={() => setLightIndex(i)}
            >
              <span
                className="g-mount"
                style={{
                  "--ar": `${img.width} / ${img.height}`,
                  "--mount-width": img.width < img.height ? "min(55svh, 720px)" : "min(82vw, 900px)",
                } as CSSProperties}
              >
              <Duo
                src={img.full}
                alt={title}
                mode="static"
                eager={i === 0}
                width={img.width}
                height={img.height}
                style={{ "--ar": `${img.width} / ${img.height}` } as CSSProperties}
              />
              <span className="g-shade" aria-hidden="true" />
              <span className="g-title" aria-hidden="true">{title}</span>
              </span>
            </button>
          );
        })}
      </div>
      </main>

      <div className="g-foot label">
        <div>
          <Link to="/" viewTransition>
            ← Back to portfolio
          </Link>
        </div>
      </div>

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
