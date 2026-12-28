import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type CSSProperties, type PointerEvent } from "react";

import { teaserImages } from "@/assets/media";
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

const FORMULA_STAGES = [
  { name: "Design", title: "CAD & collaboration", text: "I develop CAD models through the full design process in Siemens NX, collaborating with the team through Siemens Teamcenter.", detail: "My responsibilities: the firewall and additive manufacturing." },
  { name: "Analyse", title: "Composite simulation", text: "I use ANSYS composite analysis to select fibre orientations and core thickness to meet stiffness requirements under representative load cases.", detail: "My contribution: the carbon fibre reinforced polymer (CFRP) monocoque chassis." },
  { name: "Make & test", title: "From simulation to physical panels", text: "I made and tested panels using a hydraulic press, then compared the results with ANSYS composite simulation predictions.", detail: "Development and manufacture of the CFRP monocoque chassis." },
];

function Index() {
  const ref = useSiteMotion();
  const [formulaStage, setFormulaStage] = useState(0);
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
    <div className="ar" ref={ref}>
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
            <a href="#introduction" className="cover-enter label"><span>Enter the portfolio</span><span aria-hidden="true">↓</span></a>
            <span className="cover-end label" aria-hidden="true">Beyond the cover / Design in practice</span>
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
                <a href="#projects" className="btn solid">
                  View my projects ↓
                </a>
                <a href="#contact" className="btn">
                  Get in touch
                </a>
              </div>
            </div>
            <HalftoneEdge to="var(--haze)" />
          </section>

        <section id="about" className="about" data-p="" aria-label="Profile">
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

        <section id="formula" className="formula" data-p="" aria-label="Formula Student">
          <div className="formula-kicker label"><span>03 / Engineering in practice</span><span>Course project · September 2026 — Present</span></div>
          <Lines className="formula-title display" label="Chalmers Formula Student" lines={["Chalmers", <em key="formula">Formula</em>, "Student"]} />
          <p className="formula-lead">Designing, simulating and making — as part of the Chalmers Formula Student team.</p>
          <div className="formula-workflow">
            <div className="formula-selector" role="group" aria-label="Explore Formula Student work">
              {FORMULA_STAGES.map((stage, i) => <button type="button" key={stage.name} aria-pressed={formulaStage === i} aria-controls={`formula-stage-${i}`} onClick={() => setFormulaStage(i)}><span className="label">0{i + 1}</span><span>{stage.name}</span><i aria-hidden="true">↗</i></button>)}
            </div>
            <div className={`formula-panels stage-${formulaStage}`} aria-label={`${FORMULA_STAGES[formulaStage]?.name} schematic`} role="img" style={{ "--layer": formulaStage } as CSSProperties}>
              <i /><i /><i />
              <svg className="formula-analysis" viewBox="0 0 500 320" aria-hidden="true">
                <g className="analysis-grid" fill="none"><path d="M65 65H390V250H65Z M65 110H390 M65 155H390 M65 200H390 M120 65V250 M175 65V250 M230 65V250 M285 65V250 M340 65V250" /></g>
                <g className="analysis-stress" fill="none"><ellipse cx="250" cy="155" rx="125" ry="65"/><ellipse cx="250" cy="155" rx="85" ry="43"/><ellipse cx="250" cy="155" rx="40" ry="20"/></g>
                <g fill="none"><path d="M410 65V250 M400 65H420 M400 250H420 M250 20V55 M242 45L250 55L258 45" /></g>
                <text x="65" y="290">Fibre orientation / core thickness</text><text x="285" y="35">Applied load ↓</text>
              </svg>
              <svg className="formula-test" viewBox="0 0 500 320" aria-hidden="true">
                <g fill="none"><path d="M75 250V45H345V250 M60 250H360 M75 70H345 M210 70V105"/><path className="press-ram" d="M180 105H240V150H180Z M210 150V175 M202 165L210 175L218 165"/><path d="M115 200H305 M130 200L120 220H140Z M290 200L280 220H300Z"/><path className="test-panel" d="M120 190Q210 220 300 190"/><path d="M365 120H410V220H475 M410 175L430 168L450 145L475 130"/></g>
                <text x="100" y="285">Hydraulic press / panel test</text><text x="365" y="105">Compare</text><text x="365" y="245">Simulation</text>
              </svg>
              <span className="label">{formulaStage === 0 ? "Composite layers" : formulaStage === 1 ? "Composite analysis" : "Physical panel testing"} / illustrative schematic</span>
            </div>
            <div className="formula-detail">
              {FORMULA_STAGES.map((stage, i) => <div key={stage.name} id={`formula-stage-${i}`} hidden={formulaStage !== i}><h3>{stage.title}</h3><p>{stage.text}</p><p className="formula-responsibility">{stage.detail}</p></div>)}
            </div>
          </div>
          <HalftoneEdge to="var(--ultra)" />
        </section>

        <Link to="/grafisk" viewTransition className="teaser" id="visual-work" data-p="" data-cursor="Open" aria-label="04 — Photo & Design. Open the archive">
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
            <span className="label">04 — Posters, photography &amp; art direction · Open the archive →</span>
          </div>
          <div className="rail" aria-hidden="true">
            {teaserImages.map((g) => (
              <Duo key={g.thumb} src={g.full} alt="" mode="hover" tactile width={g.width} height={g.height} />
            ))}
          </div>
          <HalftoneEdge to="var(--ink)" />
        </Link>

        <section id="cv" className="cv" data-p="">
          <div className="cv-orb dots plx" aria-hidden="true" />
          <div className="label dim" style={{ marginBottom: "2rem", display: "flex", gap: "1.5rem" }}>
            <span>05</span>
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
            <span>06</span>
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
