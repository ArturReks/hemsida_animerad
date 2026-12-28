import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";

import { media } from "@/assets/media";
import { ContactForm } from "@/components/portfolio/ContactForm";
import { Projects } from "@/components/portfolio/Projects";
import { SiteNav } from "@/components/portfolio/SiteNav";

const TITLE = "Artur Rekstad — Industrial Design Engineer & Product Designer";
const DESCRIPTION =
  "Artur Rekstad is an Industrial Design Engineering student at Chalmers University of Technology, specialising in product development, engineering, UX and visual design.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://arturrekstad.se/" }],
  }),
  component: Index,
});

const SKILLS: [string, number][] = [
  ["CATIA · Alias · Inventor", 85],
  ["Figma / Interface Design", 90],
  ["Adobe Creative Suite", 90],
  ["Product Dev. & Prototyping", 80],
  ["Programming (Python · OOP)", 65],
  ["FEA / Simulation", 65],
  ["VRED", 60],
];

/** Fades in every `.reveal` element inside the container as it scrolls into view. */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            obs.unobserve(e.target);
          }
        }
      },
      { threshold: 0.1 },
    );
    root.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);
  return ref;
}

function Index() {
  const ref = useReveal();

  return (
    <div className="ar" ref={ref}>
      <SiteNav showGalleryLink />

      <main>
        <section id="hero">
          <video
            className="bg-video"
            autoPlay
            muted
            loop
            playsInline
            poster={media.heroPoster}
            aria-hidden="true"
          >
            <source src={media.heroWebm} type="video/webm" />
            <source src={media.heroMp4} type="video/mp4" />
          </video>
          <div className="hero-scrim" />
          <div className="hero-inner">
            <div className="hero-kicker">
              Industrial Design Engineering — Chalmers University of Technology
            </div>
            <h1 className="hero-title display">
              Design
              <br />
              meets
              <br />
              engineering.
            </h1>
            <p className="hero-sub">
              B.Sc. ongoing towards M.Sc., combining mechanical engineering with product development
              and visual design. Structured, technically grounded and comfortable taking
              responsibility.
            </p>
            <div className="hero-cta">
              <Link to="/" hash="projects" className="link-line">
                View my projects
              </Link>
              <Link to="/" hash="contact" className="link-line dim">
                Get in touch
              </Link>
            </div>
          </div>
        </section>

        <section id="about">
          <div>
            <h2 className="display reveal">Hi, I'm Artur.</h2>
            <p className="reveal">
              I study Industrial Design Engineering at Chalmers University of Technology — a master's
              programme combining mechanics, materials engineering and manufacturing processes with
              product development and design.
            </p>
            <p className="reveal">
              My strength lies in being technically grounded and analytical while having a strong eye
              for visual communication and design. I'm used to taking responsibility, coordinating
              projects and delivering high-quality work.
            </p>
          </div>
          <div>
            <div className="mono" style={{ marginBottom: "1rem" }}>
              Skills
            </div>
            <div className="skills">
              {SKILLS.map(([name, pct]) => (
                <div className="skill-row reveal" key={name}>
                  <span>{name}</span>
                  <span className="pct">{pct}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Projects />

        <section id="cv">
          <div className="cv-block">
            <div className="cv-title">Education</div>
            <div className="cv-item">
              <div className="cv-item-head">
                <span className="cv-item-title">M.Sc. Industrial Design Engineering</span>
                <span className="cv-item-year">2026—28</span>
              </div>
              <div className="cv-item-sub">Chalmers University of Technology · In progress</div>
            </div>
            <div className="cv-item">
              <div className="cv-item-head">
                <span className="cv-item-title">B.Sc. Industrial Design Engineering</span>
                <span className="cv-item-year">2023—26</span>
              </div>
              <div className="cv-item-sub">Chalmers University of Technology</div>
            </div>
          </div>
          <div className="cv-block">
            <div className="cv-title">Courses</div>
            <div className="cv-item last">
              <div className="cv-item-desc">
                Mechanics · Materials Engineering · Manufacturing Technology · Construction Engineering
                · Simulation-Based Strength of Materials · Applied Mechatronics · Mathematical Analysis
                · Linear Algebra · Mathematical Statistics · Applied Object-Oriented Programming ·
                Introduction to AI
              </div>
            </div>
          </div>
          <div className="cv-block" style={{ gridColumn: "1/2" }}>
            <div className="cv-title">Awards</div>
            <div className="cv-item">
              <div className="cv-item-head">
                <span className="cv-item-title">Scholarship</span>
              </div>
              <div className="cv-item-sub">Scholarship for high academic achievement</div>
            </div>
            <div className="cv-item last">
              <div className="cv-item-head">
                <span className="cv-item-title">Autodesk Inventor Certified User</span>
              </div>
              <div className="cv-item-sub">Autodesk Certification</div>
            </div>
          </div>
          <div className="cv-block" style={{ gridColumn: "2/3", gridRow: "1/4" }}>
            <div className="cv-title">Experience</div>
            <div className="cv-item">
              <div className="cv-item-head">
                <span className="cv-item-title">Art Director</span>
                <span className="cv-item-year">2023—26</span>
              </div>
              <div className="cv-item-sub">Chalmers Student Union Promotion</div>
              <div className="cv-item-desc">
                Responsible for visual concepts, layout and final production for large-scale events.
                Produces print and digital material in Adobe Suite and Figma. Coordinates projects to
                ensure quality and delivery deadlines.
              </div>
            </div>
            <div className="cv-item">
              <div className="cv-item-head">
                <span className="cv-item-title">Maths Tutor</span>
                <span className="cv-item-year">2023—24</span>
              </div>
              <div className="cv-item-sub">Studybuddy</div>
              <div className="cv-item-desc">
                Tutors students in mathematics and technical subjects. Strong ability to explain
                complex concepts clearly.
              </div>
            </div>
            <div className="cv-item">
              <div className="cv-item-head">
                <span className="cv-item-title">Unit Manager (summer)</span>
                <span className="cv-item-year">2022—24</span>
              </div>
              <div className="cv-item-sub">Kolmårdens Djurpark</div>
              <div className="cv-item-desc">
                Led teams of 10–25 staff. Responsible for scheduling, flow optimisation and
                problem-solving in a fast-paced environment.
              </div>
            </div>
            <div className="cv-item last">
              <div className="cv-item-head">
                <span className="cv-item-title">Cashier (summer)</span>
                <span className="cv-item-year">2025</span>
              </div>
              <div className="cv-item-sub">Willys</div>
            </div>
          </div>
        </section>

        <section id="contact">
          <div>
            <h2 className="display">Let's talk design.</h2>
            <p>
              Open to internships, collaborations and interesting conversations about design and
              technology.
            </p>
            <div className="contact-links">
              <a href="mailto:rekstadartur@gmail.com" className="contact-link">
                rekstadartur@gmail.com
              </a>
              <a
                href="https://linkedin.com/in/artur-rekstad"
                className="contact-link"
                target="_blank"
                rel="noreferrer"
              >
                linkedin.com/in/artur-rekstad
              </a>
              <a href="tel:0763038767" className="contact-link">
                076-303 87 67
              </a>
            </div>
          </div>
          <ContactForm />
        </section>
      </main>

      <footer className="dark">
        <div>© 2026 Artur Rekstad — Industrial Design Engineering, Chalmers</div>
        <div>Built with plain HTML</div>
      </footer>
    </div>
  );
}
