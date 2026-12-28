import { createFileRoute, Link } from "@tanstack/react-router";
import type { CSSProperties, PointerEvent } from "react";

import { portrait, teaserImages } from "@/assets/media";
import { ContactForm } from "@/components/portfolio/ContactForm";
import { Atmosphere, Duo, HalftoneEdge, Lines, useSiteMotion } from "@/components/portfolio/Motion";
import { PROJECT_INDEX, Projects } from "@/components/portfolio/Projects";
import { SiteNav } from "@/components/portfolio/SiteNav";

const TITLE = "Artur Rekstad — Industrial Design Engineer & Product Designer";
const DESCRIPTION =
  "Artur Rekstad is an Industrial Design Engineering master's student at Chalmers University of Technology, working across user research, product design, CAD, prototyping and visual design.";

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
    links: [
      { rel: "canonical", href: "https://arturrekstad.se/" },
      { rel: "preload", as: "image", href: portrait.cutout, type: "image/webp" },
    ],
  }),
  component: Index,
});

const SKILLS: { k: string; items: string[] }[] = [
  { k: "Design", items: ["User research", "Usability", "Ergonomic analysis", "Product semiotics", "Prototyping", "Material selection"] },
  { k: "CAD & visual", items: ["Siemens NX & Teamcenter", "CATIA", "Autodesk Inventor", "Autodesk Alias", "Figma", "Adobe Creative Suite"] },
  { k: "Analysis & making", items: ["ANSYS · FEA/FEM", "Topology optimisation", "Physical testing", "Composite layup, bagging & curing", "Jig & mould making", "SLS & FDM 3D printing"] },
  { k: "Code & languages", items: ["Python", "Swedish — native", "English — fluent"] },
];

const BAND = ["User research", "Usability", "Ergonomics", "Product semiotics", "CAD", "Prototyping", "Composites", "3D printing"];

type CvItem = { when: string; what: string; where?: string; points?: string[] };
const CV: { k: string; title: string; items: CvItem[] }[] = [
  {
    k: "A",
    title: "Education",
    items: [
      { when: "2026 — 28", what: "M.Sc. Industrial Design Engineering", where: "Chalmers University of Technology, Gothenburg · In progress" },
      { when: "2023 — 26", what: "B.Sc. Industrial Design Engineering", where: "Chalmers University of Technology, Gothenburg · Completed" },
    ],
  },
  {
    k: "B",
    title: "Engineering",
    items: [
      {
        when: "Sep 2026 — Now",
        what: "Chalmers Formula Student",
        where: "Course project",
        points: [
          "Responsible for the firewall and additive manufacturing; contribute to the carbon fibre reinforced polymer (CFRP) monocoque chassis.",
          "Develop CAD models through the full design process in Siemens NX, collaborating team-wide through Siemens Teamcenter.",
          "Use ANSYS composite analysis to select fibre orientations and core thickness for required stiffness under representative load cases.",
          "Made and tested panels using a hydraulic press, and compared the results with the ANSYS composite simulation predictions.",
        ],
      },
    ],
  },
  {
    k: "C",
    title: "Experience",
    items: [
      {
        when: "May — Sep 2026",
        what: "Head Waiter, Grand Curiosa",
        where: "Liseberg",
        points: ["Coordinated daily operations for 30+ staff and breakfast service for up to 1,700 guests per day."],
      },
      {
        when: "Nov 2024 — Jun 2026",
        what: "Art Director",
        where: "Chalmers Student Union Promotion",
        points: ["Delivered visual direction for 30+ campaigns and branded event materials for 1,140 participants."],
      },
      {
        when: "Mar 2023 — Aug 2024",
        what: "Unit Manager",
        where: "Kolmårdens Djurpark",
        points: ["Supervised 50+ staff across five restaurant and retail units; coordinated scheduling and orders."],
      },
      {
        when: "2023 — 24",
        what: "Maths Tutor",
        where: "Studybuddy",
        points: ["Tutored students in mathematics and technical subjects."],
      },
      { when: "Summer 2025", what: "Cashier", where: "Willys" },
    ],
  },
  {
    k: "D",
    title: "Certified & awarded",
    items: [
      { when: "ACU", what: "Autodesk Certified User, Autodesk Inventor", where: "Autodesk certification" },
      { when: "AI", what: "Artificial Intelligence Fundamentals", where: "Certification" },
      { when: "Award", what: "Scholarship", where: "Scholarship for high academic achievement" },
    ],
  },
];

const COURSES = [
  "Mechanics",
  "Materials Engineering",
  "Manufacturing Technology",
  "Construction Engineering",
  "Simulation-Based Strength of Materials",
  "Applied Mechatronics",
  "Mathematical Analysis",
  "Linear Algebra",
  "Mathematical Statistics",
  "Applied Object-Oriented Programming",
  "Introduction to AI",
];

function Index() {
  const ref = useSiteMotion();
  /** The cover's layers drift a little with the mouse (CSS reads --mx / --my). */
  const onCoverMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    e.currentTarget.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
  };

  return (
    <div className="ar" ref={ref}>
      <Atmosphere />
      <SiteNav home />

      <main>
        <section id="hero" className="cover" style={{ "--cut": `url(${portrait.cutout})` } as CSSProperties}>
          <h1 className="sr-only">Artur Rekstad — industrial design engineer and product designer</h1>
          <div className="cover-poster" data-p="" onPointerMove={onCoverMove}>
            <div className="cover-meta label">
              <span>Portfolio — 2026</span>
              <span className="dim">Industrial Design Engineering · Chalmers University of Technology</span>
              <span className="status">Looking for a summer job or internship in industrial design or product development</span>
            </div>
            <div className="cover-disc" aria-hidden="true">
              <i />
              <i className="dots" />
            </div>
            <p className="cover-side label dim" aria-hidden="true">
              Gothenburg, Sweden — 57.71° N, 11.97° E
            </p>
            <span className="cn cn1 display" aria-hidden="true">
              <span>Artur</span>
            </span>
            <div className="cover-stage">
              <div className="cover-fig">
                <span className="cover-ht dots" aria-hidden="true" />
                <img
                  src={portrait.cutout}
                  alt="Portrait of Artur Rekstad"
                  width={portrait.cutoutWidth}
                  height={portrait.cutoutHeight}
                  fetchPriority="high"
                />
              </div>
            </div>
            <ul className="cover-toc label" aria-label="In this portfolio">
              <li className="dim">In this issue</li>
              {PROJECT_INDEX.slice(0, 3).map((p, i) => (
                <li key={p.id}>
                  <a href={`#project-${p.id}`}>
                    <span className="dim">{String(i + 1).padStart(2, "0")}</span>
                    <span>{p.name}</span>
                  </a>
                </li>
              ))}
              <li>
                <a href="#projects">
                  <span className="dim">+{PROJECT_INDEX.length - 3}</span>
                  <span>All projects ↓</span>
                </a>
              </li>
            </ul>
            <span className="cn cn2 display" aria-hidden="true">
              <span>Rekstad</span>
            </span>
          </div>

          <div className="cover-band">
            <Lines
              as="p"
              className="cover-say"
              label="Design meets engineering."
              lines={[
                <>
                  Design <em>meets</em>
                </>,
                "engineering.",
              ]}
            />
            <div className="cover-intro" data-rv="up">
              <p className="cover-sub">
                I'm Artur — a master's student in Industrial Design Engineering at Chalmers. I work where user
                research, form and hands-on engineering meet: from interviews and sketches to CAD, composites and
                things you can actually hold.
              </p>
              <div className="cover-cta">
                <a href="#projects" className="btn solid">
                  View my projects ↓
                </a>
                <a href="#contact" className="btn">
                  Get in touch
                </a>
              </div>
            </div>
          </div>
          <HalftoneEdge to="var(--haze)" />
        </section>

        <section id="about" className="about" data-p="">
          <div className="about-grid">
            <div className="about-text">
              <div className="about-tag label">
                <span>01</span>
                <span>Profile</span>
              </div>
              <Lines
                className="about-h display"
                label="Hi, I'm Artur."
                lines={[
                  "Hi, I'm",
                  <em key="e">Artur.</em>,
                ]}
              />
              <p className="about-state" data-rv="up">
                I like products that are <em>thought through</em> from both ends — who will use them, and how
                they will actually be made.
              </p>
              <div className="about-body" data-rv="up">
                <p>
                  I'm doing my master's in Industrial Design Engineering at Chalmers University of Technology
                  in Gothenburg, after finishing my bachelor's in the same programme. My projects so far span
                  user research, usability, ergonomics, product semiotics, CAD and prototyping.
                </p>
                <p>
                  I also like getting my hands dirty. Right now that means Chalmers Formula Student, where I'm
                  responsible for the firewall and additive manufacturing and help build the carbon-fibre
                  monocoque chassis — laying up composites, pressing test panels and checking them against
                  simulation.
                </p>
                <p>
                  Alongside the engineering there has always been a visual side: I spent a year and a half as
                  Art Director for Chalmers Student Union Promotion, and photography and graphic design are
                  still a big part of what I do.
                </p>
              </div>
            </div>
            <div className="about-pics">
              <Duo
                src={portrait.full}
                alt="Artur Rekstad sitting by an open window in warm evening light"
                className="about-img1 plx"
                reveal="clip"
                width={1920}
                height={1282}
              />
              <p className="about-cap label dim">Fig. 01 — Artur, by the window</p>
            </div>
          </div>

          <div className="skills">
            {SKILLS.map((s, i) => (
              <div className="skill" key={s.k} data-rv="up" style={{ "--d": `${i * 0.08}s` } as CSSProperties}>
                <div className="skill-k label">
                  <span>{s.k}</span>
                  <span className="dim">S/0{i + 1}</span>
                </div>
                <ul>
                  {s.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <div className="band tilt" data-p="" aria-hidden="true">
          <div className="band-track display">
            {[...BAND, ...BAND].map((b, i) => (
              <span key={i} style={{ display: "contents" }}>
                <span className={i % 2 ? "stroke" : ""}>{b}</span>
                <i>●</i>
              </span>
            ))}
          </div>
        </div>

        <section id="projects" className="work-intro" data-p="">
          <div className="label dim" style={{ marginBottom: "2rem", display: "flex", gap: "1.5rem" }}>
            <span>02</span>
            <span>Selected work</span>
          </div>
          <Lines
            className="display"
            label="Selected work, seven projects"
            lines={[
              "Selected",
              <>
                <em>work</em>
                <sup>(07)</sup>
              </>,
            ]}
          />
          <p data-rv="up">
            Seven projects from Chalmers — a thesis, course work and team projects. Each one opens up into the
            brief, the problem and how we got to the result.
          </p>
          <ol className="work-index label">
            {PROJECT_INDEX.map((p, i) => (
              <li key={p.id}>
                <a href={`#project-${p.id}`}>
                  <span className="dim">{String(i + 1).padStart(2, "0")}</span>
                  <span>{p.name}</span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        <Projects />

        <Link to="/grafisk" viewTransition className="teaser" data-p="" data-cursor="Open">
          <div className="teaser-head">
            <Lines
              className="display"
              label="Photo & Design"
              lines={[
                "Photo",
                <>
                  <em>&amp;</em> Design
                </>,
              ]}
            />
            <span className="label">03 — Posters, photography &amp; art direction · Open the archive →</span>
          </div>
          <div className="rail" aria-hidden="true">
            {teaserImages.map((g) => (
              <Duo key={g.thumb} src={g.thumb} alt="" mode="hover" width={g.width} height={g.height} />
            ))}
          </div>
          <HalftoneEdge to="var(--ink)" />
        </Link>

        <section id="cv" className="cv" data-p="">
          <div className="cv-orb dots plx" aria-hidden="true" />
          <div className="label dim" style={{ marginBottom: "2rem", display: "flex", gap: "1.5rem" }}>
            <span>04</span>
            <span>Curriculum vitae</span>
          </div>
          <Lines
            className="cv-h display"
            label="The CV"
            lines={[
              <>
                The <em>CV</em>
              </>,
            ]}
          />
          {CV.map((block) => (
            <div className="cv-block" key={block.k}>
              <div className="rule" data-rv="rule" />
              <div className="cv-k">
                <span className="label">{block.k}</span>
                <b>{block.title}</b>
              </div>
              <div className="cv-items">
                {block.items.map((it) => (
                  <div className="cv-item" key={it.what} data-rv="up">
                    <div className="cv-when">{it.when}</div>
                    <div className="cv-what">
                      <h3>{it.what}</h3>
                      {it.where ? <p className="where label dim">{it.where}</p> : null}
                      {it.points ? (
                        <ul>
                          {it.points.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div className="cv-block">
            <div className="rule" data-rv="rule" />
            <div className="cv-k">
              <span className="label">E</span>
              <b>Courses</b>
            </div>
            <div className="cv-items cv-tags" data-rv="up">
              {COURSES.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
          </div>
          <HalftoneEdge to="var(--coral)" />
        </section>

        <section id="contact" className="contact" data-p="">
          <div className="label" style={{ marginBottom: "2rem", display: "flex", gap: "1.5rem" }}>
            <span>05</span>
            <span>Contact</span>
          </div>
          <Lines
            className="contact-h display"
            label="Let's talk design."
            lines={[
              "Let's talk",
              <em key="e">design.</em>,
            ]}
          />
          <div className="contact-grid">
            <div className="contact-info" data-rv="up">
              <p>Open to internships, summer jobs, collaborations and good conversations about design and technology.</p>
              <a href="mailto:rekstadartur@gmail.com" className="contact-link">
                <span className="label">Email</span>
                <span>rekstadartur@gmail.com</span>
              </a>
              <a href="https://linkedin.com/in/artur-rekstad" className="contact-link" target="_blank" rel="noreferrer">
                <span className="label">LinkedIn</span>
                <span>linkedin.com/in/artur-rekstad</span>
              </a>
              <a href="tel:+46763038767" className="contact-link">
                <span className="label">Phone</span>
                <span>+46 76 303 87 67</span>
              </a>
            </div>
            <ContactForm />
          </div>
          <footer className="foot label">
            <span>© 2026 Artur Rekstad</span>
            <span>Industrial Design Engineering, Chalmers — Gothenburg, Sweden</span>
            <a href="#hero">Back to top ↑</a>
          </footer>
        </section>
      </main>
    </div>
  );
}
