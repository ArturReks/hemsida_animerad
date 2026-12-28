import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

const SECTIONS = [
  { hash: "about", label: "About" },
  { hash: "cv", label: "CV" },
  { hash: "contact", label: "Contact" },
];

/** `home` renders in-page anchors; other pages link back to the home page sections. */
export function SiteNav({ home = false }: { home?: boolean }) {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState(0);
  const [chapter, setChapter] = useState("Cover");

  useEffect(() => {
    if (!home) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      setPosition(distance > 0 ? Math.round(window.scrollY / distance * 1000) : 0);
      const chapters = [{ hash: "hero", label: "Cover" }, { hash: "introduction", label: "Introduction" }, ...SECTIONS.slice(0, 1), { hash: "work", label: "Work" }, ...SECTIONS.slice(1)];
      let current = "Cover";
      for (const section of chapters) {
        if ((document.getElementById(section.hash)?.getBoundingClientRect().top ?? Infinity) <= window.innerHeight * 0.4) current = section.label;
      }
      setChapter(current);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => { observer.disconnect(); window.removeEventListener("scroll", schedule); if (frame) cancelAnimationFrame(frame); };
  }, [home]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Solid bar once past the top; tucks away while scrolling down, returns on scroll up.
  const [bar, setBar] = useState<"top" | "solid" | "away">("top");
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setBar(y < 80 ? "top" : y > last + 4 ? "away" : y < last - 4 ? "solid" : (b) => (b === "top" ? "solid" : b));
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const navClass = ["nav", bar !== "top" ? "solid" : "", bar === "away" && !open ? "away" : "", open ? "menu-open" : ""].filter(Boolean).join(" ");

  const close = () => setOpen(false);
  const section = (hash: string, children: ReactNode) =>
    home ? (
      <a href={`#${hash}`} onClick={close}>
        {children}
      </a>
    ) : (
      <Link to="/" hash={hash} viewTransition onClick={close}>
        {children}
      </Link>
    );
  const gallery = (children: ReactNode) => (
    <Link to="/grafisk" viewTransition onClick={close}>
      {children}
    </Link>
  );

  return (
    <>
      {home ? <div className="page-position" role="group" aria-label={`Current section: ${chapter}`}>
        <span className="position-label label">{chapter}</span>
        <div className="position-dots" aria-hidden="true">{["Cover", "Introduction", "About", "Work", "CV", "Contact"].map((name) => <i key={name} className={chapter === name ? "active" : ""} />)}</div>
        <span className="position-line" aria-hidden="true" style={{ height: `${position / 10}%` }} />
      </div> : null}
      <nav className={navClass} aria-label="Main">
        {home ? (
          <a href="#hero" className="nav-logo">
            Artur<em>Rekstad</em>
          </a>
        ) : (
          <Link to="/" viewTransition className="nav-logo">
            Artur<em>Rekstad</em>
          </Link>
        )}
        <ul className="label">
          <li><Link to="/projects" viewTransition onClick={close}>Projects</Link></li>
          {SECTIONS.map((s) => (
            <li key={s.hash}>{section(s.hash, s.label)}</li>
          ))}
          <li>{gallery("Photo & Design")}</li>
        </ul>
        <button
          type="button"
          className="nav-toggle label"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>
      <div className={open ? "menu open" : "menu"} id="site-menu" aria-hidden={!open}>
        <div><Link to="/projects" viewTransition onClick={close}><span className="label">01</span>Projects</Link></div>
        {SECTIONS.map((s, i) => (
          <div key={s.hash}>
            {section(
              s.hash,
              <>
                <span className="label">0{i + 2}</span>
                {s.label}
              </>,
            )}
          </div>
        ))}
        <div>
          {gallery(
            <>
              <span className="label">05</span>
              Photo &amp; Design
            </>,
          )}
        </div>
      </div>
    </>
  );
}
