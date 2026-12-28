import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type CSSProperties } from "react";
import { FormulaSchematic } from "@/components/portfolio/FormulaSchematic";
import { Atmosphere, HalftoneEdge, Lines, useSiteMotion } from "@/components/portfolio/Motion";
import { PROJECT_INDEX, Projects } from "@/components/portfolio/Projects";
import { SiteNav } from "@/components/portfolio/SiteNav";

const TITLE = "Projects — Artur Rekstad";
const DESCRIPTION = "Product design, research and engineering projects by Artur Rekstad, including Chalmers Formula Student.";
export const Route = createFileRoute("/projects")({
  head: () => ({ meta: [
    { title: TITLE }, { name: "description", content: DESCRIPTION },
    { property: "og:title", content: TITLE }, { property: "og:description", content: DESCRIPTION },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ProjectsPage,
});

const FORMULA_STAGES = [
  { name: "Design", title: "CAD & collaboration", text: "I develop CAD models through the full design process in Siemens NX, collaborating with the team through Siemens Teamcenter.", detail: "My responsibilities: the firewall and additive manufacturing." },
  { name: "Analyse", title: "Composite simulation", text: "I use ANSYS composite analysis to select fibre orientations and core thickness to meet stiffness requirements under representative load cases.", detail: "My contribution: the carbon fibre reinforced polymer (CFRP) monocoque chassis." },
  { name: "Make & test", title: "From simulation to physical panels", text: "I made and tested panels using a hydraulic press, then compared the results with ANSYS composite simulation predictions.", detail: "Development and manufacture of the CFRP monocoque chassis." },
];

function ProjectsPage() {
  const ref = useSiteMotion();
  const [formulaStage, setFormulaStage] = useState(0);
  return <div className="ar projects-page" ref={ref}>
    <Atmosphere /><SiteNav />
    <main>
        <section id="projects" className="work-intro" data-p="">
          <div className="project-cover-disc dots plx" aria-hidden="true" />
          <div className="project-masthead label"><Link to="/" viewTransition>← Portfolio</Link><Link to="/grafisk" viewTransition>Photo &amp; Design ↗</Link></div>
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
            <li><a href="#formula"><span className="dim">08</span><span>Chalmers Formula Student</span></a></li>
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
              <FormulaSchematic />
              <span className="label">{formulaStage === 0 ? "Composite layers" : formulaStage === 1 ? "Composite analysis" : "Physical panel testing"} / illustrative schematic</span>
            </div>
            <div className="formula-detail">
              {FORMULA_STAGES.map((stage, i) => <div key={stage.name} id={`formula-stage-${i}`} hidden={formulaStage !== i}><h3>{stage.title}</h3><p>{stage.text}</p><p className="formula-responsibility">{stage.detail}</p></div>)}
            </div>
          </div>
          <HalftoneEdge to="var(--night)" />
        </section>


    </main>
    <footer className="g-foot label"><Link to="/" hash="contact" viewTransition>Get in touch ↗</Link><Link to="/" viewTransition>← Back to portfolio</Link></footer>
  </div>;
}
