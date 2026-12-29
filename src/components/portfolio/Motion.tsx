import { createElement, useEffect, useId, useRef, type CSSProperties, type ReactNode, type PointerEvent as ReactPointerEvent } from "react";

/**
 * Wires up the page's scroll motion:
 * - `[data-rv]` elements get the class `in` once they scroll into view (CSS does the reveal).
 * - `[data-p]` elements get a `--p` custom property (0 → 1) for their progress through the viewport,
 *   which CSS uses for parallax, scaling and scroll-driven type.
 * Pass a `key` that changes whenever the set of elements changes (e.g. a filter).
 */
export function useSiteMotion(key: string = "") {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reveals = root.querySelectorAll<HTMLElement>("[data-rv]");
    const timeline = Array.from(root.querySelectorAll<HTMLElement>("[data-timeline]"));
    const revealVisible = () => {
      reveals.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom > 0 && r.top < window.innerHeight) el.classList.add("in");
      });
    };
    revealVisible();

    if (root.classList.contains("archive-page")) {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        reveals.forEach((el) => el.classList.add("in"));
        return;
      }
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              io.unobserve(e.target);
            }
          }
        },
        { threshold: 0, rootMargin: "100px 0px" },
      );
      reveals.forEach((el) => {
        if (!el.classList.contains("in")) io.observe(el);
      });
      return () => io.disconnect();
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      reveals.forEach((el) => el.classList.add("in"));
      timeline.forEach((el) => el.style.setProperty("--travel", "1"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0, rootMargin: "0px" },
    );
    reveals.forEach((el) => {
      if (!el.classList.contains("in")) io.observe(el);
    });

    const tracked = new Set<HTMLElement>();
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const next: [HTMLElement, number][] = [];
      for (const el of tracked) {
        const r = el.getBoundingClientRect();
        next.push([el, Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)))]);
        if (el.classList.contains("cover")) {
          el.style.setProperty("--exit", Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh))).toFixed(4));
        }
      }
      for (const [el, p] of next) el.style.setProperty("--p", p.toFixed(4));
      for (const el of timeline) {
        const r = el.getBoundingClientRect();
        const travel = Math.min(1, Math.max(0, (vh * 0.55 - r.top) / r.height));
        el.style.setProperty("--travel", travel.toFixed(4));
        el.classList.toggle("travelling", travel > 0 && travel < 1);
        const path = el.querySelector<SVGPathElement>(".timeline-travel");
        const marker = el.querySelector<SVGEllipseElement>(".timeline-traveller");
        if (path && marker) {
          const point = path.getPointAtLength(path.getTotalLength() * travel);
          marker.setAttribute("cx", point.x.toFixed(2));
          marker.setAttribute("cy", point.y.toFixed(2));
          // Keep the moving dot circular despite the stretched SVG gutter.
          const gutterWidth = marker.ownerSVGElement?.getBoundingClientRect().width ?? r.width * 0.22;
          marker.setAttribute("ry", (3 * gutterWidth / r.height).toFixed(3));
        }
      }
      revealVisible();
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const pio = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) tracked.add(e.target as HTMLElement);
          else tracked.delete(e.target as HTMLElement);
        }
        schedule();
      },
      { rootMargin: "15% 0px" },
    );
    root.querySelectorAll<HTMLElement>("[data-p]").forEach((el) => pio.observe(el));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("hashchange", schedule);

    return () => {
      io.disconnect();
      pio.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("hashchange", schedule);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [key]);

  return ref;
}

/** Film grain plus a cursor dot that grows over links and shows a label over `[data-cursor]` targets. */
export function Atmosphere() {
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = dot.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;
    const tick = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!el.classList.contains("on")) {
        x = tx;
        y = ty;
        el.classList.add("on");
      }
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onOver = (e: PointerEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      const labelled = target?.closest<HTMLElement>("[data-cursor]");
      const label = labelled?.dataset["cursor"] ?? "";
      el.textContent = label;
      el.classList.toggle("big", label !== "");
      el.classList.toggle("link", label === "" && !!target?.closest("a, button"));
    };
    const onLeave = () => el.classList.remove("on");
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <div className="cursor" ref={dot} aria-hidden="true" />
    </>
  );
}

/** Headline whose lines slide up from behind a mask when scrolled into view. */
export function Lines({
  as = "h2",
  className = "",
  lines,
  label,
}: {
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  lines: ReactNode[];
  label?: string;
}) {
  return createElement(
    as,
    { className: `lines ${className}`, "data-rv": "", "aria-label": label },
    lines.map((line, i) => (
      <span className="ln" key={i} style={{ "--i": i } as CSSProperties} aria-hidden={label ? true : undefined}>
        <span>{line}</span>
      </span>
    )),
  );
}

/** Halftone dot gradient along the bottom of a section, dissolving into the next section's colour. */
export function HalftoneEdge({ to }: { to: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const rows = 12;
  const cell = 15;
  const circles: ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    const radius = 0.6 + ((r + 1) / rows) * 11;
    const cy = r * cell + cell / 2;
    if (r % 2 === 0) {
      circles.push(<circle key={r} cx={cell / 2} cy={cy} r={radius} />);
    } else {
      circles.push(<circle key={`${r}a`} cx={0} cy={cy} r={radius} />, <circle key={`${r}b`} cx={cell} cy={cy} r={radius} />);
    }
  }
  return (
    <svg
      className="ht-edge"
      data-p=""
      aria-hidden="true"
      style={{ color: to }}
    >
      <defs>
        <pattern id={id} width={cell} height={cell * rows} patternUnits="userSpaceOnUse">
          <g fill="currentColor">{circles}</g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** An overlapping colour seam; its print field follows the existing scroll clock. */
export function HomeSeam({ to }: { to: string }) {
  return (
    <div className="home-seam" data-p="" style={{ "--seam-to": to } as CSSProperties} aria-hidden="true">
      <div className="seam-tide" />
      <HalftoneEdge to={to} />
    </div>
  );
}

type DuoProps = {
  src: string;
  alt: string;
  /** develop: fades from duotone halftone into full colour once in view; hover: on hover; static: stays duotone. */
  mode?: "develop" | "hover" | "static";
  reveal?: "clip" | "wipe" | "up";
  className?: string;
  style?: CSSProperties;
  width?: number;
  height?: number;
  eager?: boolean;
  tactile?: boolean;
};

/** Image printed as a two-colour halftone (colours from --duo-light / --duo-dark). */
export function Duo({ src, alt, mode = "develop", reveal, className = "", style, width, height, eager, tactile }: DuoProps) {
  const cls = ["duo", mode === "develop" ? "develop" : "", mode === "hover" ? "hover-color" : "", tactile ? "tactile" : "", className]
    .filter(Boolean)
    .join(" ");
  const load = eager ? {} : { loading: "lazy" as const };
  const size = width && height ? { width, height } : {};
  const move = (e: ReactPointerEvent<HTMLSpanElement>) => {
    if (!tactile || e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    el.style.setProperty("--photo-x", `${x * 100}%`);
    el.style.setProperty("--photo-y", `${y * 100}%`);
    el.style.setProperty("--photo-dx", `${(x - 0.5) * 6}px`);
    el.style.setProperty("--photo-dy", `${(y - 0.5) * 6}px`);
  };
  return (
    <span className={cls} style={style} onPointerMove={move} onPointerLeave={(e) => { e.currentTarget.style.setProperty("--photo-dx", "0px"); e.currentTarget.style.setProperty("--photo-dy", "0px"); }} {...(mode === "develop" || reveal ? { "data-rv": reveal ?? "" } : {})}>
      <img className="duo-g" src={src} alt={alt} {...size} {...load} {...(eager ? { fetchPriority: "high" } : {})} />
      {mode !== "static" ? <img className="duo-c" src={src} alt="" aria-hidden="true" {...load} /> : null}
    </span>
  );
}
