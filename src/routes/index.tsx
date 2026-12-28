import { createFileRoute, Link } from "@tanstack/react-router";
import { type CSSProperties, type PointerEvent } from "react";

import { ContactForm } from "@/components/portfolio/ContactForm";
import { Atmosphere, HalftoneEdge, Lines, useSiteMotion } from "@/components/portfolio/Motion";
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
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
    e.currentTarget.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
    e.currentTarget.style.setProperty("--cx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--cy", `${e.clientY - r.top}px`);
    e.currentTarget.style.setProperty("--active", "1");
  };

  return (
    <div className="ar home-page" ref={ref}>
      <Atmosphere />
      <SiteNav home />

      <main>
        <section id="hero" className="cover" data-p="">
          <h1 className="sr-only">Artur Rekstad — industrial design engineer and product designer</h1>
          <div className="cover-poster" onPointerMove={onCoverMove} onPointerLeave={(e) => e.currentTarget.style.setProperty("--active", "0")}>
            <div className="cover-response dots" aria-hidden="true" />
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
            <ul className="cover-toc label" aria-label="In this portfolio">
              <li><a href="#about"><span className="dim">01</span><span>Profile &amp; skills</span></a></li>
              <li><Link to="/projects" viewTransition><span className="dim">02</span><span>Selected work ↗</span></Link></li>
              <li><a href="#cv"><span className="dim">03</span><span>Career &amp; education</span></a></li>
              <li><a href="#contact"><span className="dim">04</span><span>Contact</span></a></li>
            </ul>
            <span className="cn cn2 display" aria-hidden="true">
              <span>Rekstad</span>
            </span>
            <a href="#introduction" className="cover-enter label" aria-label="Scroll to introduction"><span aria-hidden="true">↓</span></a>
          </div>
        </section>

          <section id="introduction" className="cover-band" data-p="">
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
                <Link to="/projects" viewTransition className="project-action">View my projects ↗</Link>
                <a href="#contact" className="project-action">
                  Get in touch
                </a>
              </div>
            </div>
            <HalftoneEdge to="var(--haze)" />
          </section>

        <section id="about" className="about" data-p="" aria-label="Profile">
          <div className="profile-halftone dots plx" aria-hidden="true" />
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
              <p className="about-state">
                I like products that are <em>thought through</em> from both ends — who will use them, and how
                they will actually be made.
              </p>
              <div className="about-body">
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
          <HalftoneEdge to="var(--ink)" />
        </section>

        <section id="work" className="home-directory" aria-label="Explore my work">
          <div className="label"><span>02 / Work</span><span>Two ways into the portfolio</span></div>
          <Link to="/projects" viewTransition className="directory-link" data-cursor="Explore">
            <span className="label">01 / Product design &amp; engineering</span>
            <h2 className="display">Selected <em>work.</em></h2><span className="directory-arrow" aria-hidden="true">↗</span>
            <p>Seven project stories &amp; Chalmers Formula Student</p>
          </Link>
          <Link to="/grafisk" viewTransition className="directory-link" data-cursor="Explore">
            <span className="label">02 / Visual archive</span>
            <h2 className="display">Photo <em>&amp; Design.</em></h2><span className="directory-arrow" aria-hidden="true">↗</span>
            <p>Photography, posters &amp; art direction</p>
          </Link>
        </section>

        <section id="cv" className="cv" data-p="">
          <div className="cv-orb dots plx" aria-hidden="true" />
          <div className="label dim" style={{ marginBottom: "2rem", display: "flex", gap: "1.5rem" }}>
            <span>03</span>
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
          <div className="cv-timeline" aria-label="Career and education timeline">
            {[{ year: "2023", names: ["Unit Manager", "Maths Tutor", "B.Sc. Industrial Design Engineering"] }, { year: "2024", names: ["Art Director"] }, { year: "2025", names: ["Cashier"] }, { year: "2026", names: ["Head Waiter, Grand Curiosa", "M.Sc. Industrial Design Engineering", "Chalmers Formula Student"] }].map((period) => (
              <div className="timeline-period" key={period.year} data-timeline="">
                <svg className="timeline-curve" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  <path className="timeline-track" d="M50 0 C50 18 92 18 92 38 S8 64 8 78 S50 90 50 100" />
                  <path className="timeline-travel" d="M50 0 C50 18 92 18 92 38 S8 64 8 78 S50 90 50 100" pathLength="1" />
                  <ellipse className="timeline-traveller" cx="50" cy="0" rx="3" ry="0.7" />
                </svg>
                <div className="timeline-year display" data-rv="up">{period.year}<span className="timeline-year-dot" aria-hidden="true" /></div>
                <div className="timeline-events">
                  {period.names.map((name) => {
                    const block = CV.find((group) => group.items.some((item) => item.what === name));
                    const item = block?.items.find((entry) => entry.what === name);
                    if (!item) return null;
                    return <article className="timeline-event" key={name} data-rv="up">
                      <div className="label timeline-meta"><span>{block?.title}</span><span>{item.when}</span></div>
                      <h3>{item.what}</h3>
                      {item.where ? <p className="label dim">{item.where}</p> : null}
                      {item.points ? <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul> : null}
                    </article>;
                  })}
                </div>
              </div>
            ))}
          </div>
          <div className="timeline-notes">
            <h3 className="label">Certified &amp; awarded</h3>
            {CV.find((block) => block.k === "D")?.items.map((item) => <div key={item.what}><h4>{item.what}</h4><p className="dim">{item.where}</p></div>)}
          </div>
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
          <HalftoneEdge to="var(--haze)" />
        </section>

        <section id="contact" className="contact" data-p="">
          <div className="label" style={{ marginBottom: "2rem", display: "flex", gap: "1.5rem" }}>
            <span>04</span>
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
