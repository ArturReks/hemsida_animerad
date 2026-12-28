import { Link } from "@tanstack/react-router";

export function SiteNav({ showGalleryLink = false }: { showGalleryLink?: boolean }) {
  return (
    <nav aria-label="Main">
      {showGalleryLink ? (
        <Link to="/" hash="hero" className="nav-logo">
          Artur Rekstad
        </Link>
      ) : (
        <Link to="/" className="nav-logo">
          Artur Rekstad
        </Link>
      )}
      <ul>
        <li>
          <Link to="/" hash="about">
            About
          </Link>
        </li>
        <li>
          <Link to="/" hash="projects">
            Projects
          </Link>
        </li>
        <li>
          <Link to="/" hash="cv">
            CV
          </Link>
        </li>
        <li>
          <Link to="/" hash="contact">
            Contact
          </Link>
        </li>
        {showGalleryLink ? (
          <li>
            <Link to="/grafisk">Photo &amp; Design</Link>
          </li>
        ) : null}
      </ul>
    </nav>
  );
}
