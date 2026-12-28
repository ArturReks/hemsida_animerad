import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

const SECTIONS = [
  { hash: "about", label: "About" },
  { hash: "projects", label: "Projects" },
  { hash: "formula", label: "Formula Student" },
  { hash: "cv", label: "CV" },
  { hash: "contact", label: "Contact" },
];

/** `home` renders in-page anchors; other pages link back to the home page sections. */
export function SiteNav({ home = false }: { home?: boolean }) {
  const [open, setOpen] = useState(false);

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
        {SECTIONS.map((s, i) => (
          <div key={s.hash}>
            {section(
              s.hash,
              <>
                <span className="label">0{i + 1}</span>
                {s.label}
              </>,
            )}
          </div>
        ))}
        <div>
          {gallery(
            <>
              <span className="label">06</span>
              Photo &amp; Design
            </>,
          )}
        </div>
      </div>
    </>
  );
}
