import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

import { bagSlides, kandImages, mecenatSlides, media } from "@/assets/media";
import { Lightbox } from "./Lightbox";
import { Slider } from "./Slider";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="p-field">
      <span className="mono">{label}</span>
      <p>{children}</p>
    </div>
  );
}

function Stats({ items }: { items: [string, string][] }) {
  return (
    <div className="p-stats">
      {items.map(([n, l]) => (
        <div key={l}>
          <span className="n">{n}</span>
          <span className="l">{l}</span>
        </div>
      ))}
    </div>
  );
}

function Quote({ children, attr, dim }: { children: ReactNode; attr?: string; dim?: boolean }) {
  return (
    <p className="p-quote" style={dim ? { opacity: 0.6 } : undefined}>
      {children}
      {attr ? <span className="attr">{attr}</span> : null}
    </p>
  );
}

type Modal = "mecenat" | "poster" | null;

export function Projects() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [modal, setModal] = useState<Modal>(null);
  const [kandIndex, setKandIndex] = useState<number | null>(null);
  const rows = useRef<(HTMLDivElement | null)[]>([]);

  function toggle(i: number) {
    const opening = openIndex !== i;
    setOpenIndex(opening ? i : null);
    if (opening) {
      setTimeout(() => rows.current[i]?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    }
  }

  useEffect(() => {
    if (!modal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModal(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [modal]);

  const shiftKand = useCallback(
    (dir: number) =>
      setKandIndex((i) => (i === null ? i : (i + dir + kandImages.length) % kandImages.length)),
    [],
  );
  const closeKand = useCallback(() => setKandIndex(null), []);

  const projects: { title: string; tag: string; body: ReactNode }[] = [
    {
      title: "Mecenat, Usability Redesign",
      tag: "UX / Usability",
      body: (
        <>
          <div>
            <p className="p-lead">Cluttered. Ad-heavy. Unused.</p>
            <Quote attr="Test participant, FFP1">"Games? What are you talking about?"</Quote>
            <Quote attr="Test participant, FFP6" dim>
              "It feels like an ad platform, not fun to use."
            </Quote>
            <Stats
              items={[
                ["34%", "faster tasks"],
                ["66%", "preferred redesign"],
                ["6", "participants"],
              ]}
            />
          </div>
          <div>
            <Field label="Brief">
              Investigate and improve the usability of the Mecenat student app — a tool for student
              discounts, student ID and student lifestyle content.
            </Field>
            <Field label="Problem">
              User testing showed the app felt cluttered and advertisement-heavy. Student ID and
              discounts were recognised by all, but games (0%) and tips (6%) were barely discovered.
            </Field>
            <Field label="Solution">
              Redesign of the home screen, campaign page and menu structure focusing on clearer
              information hierarchy and improved guessability.
            </Field>
            <Field label="Tools">
              Figma · User interviews · Formative &amp; summative evaluation · A/B testing
            </Field>
            <Field label="Team">
              Sonja Bergman, Silja Kuang, Karin Lindgren, Artur Rekstad, Amelie Russberg
            </Field>
            <button type="button" className="p-inline-btn" onClick={() => setModal("mecenat")}>
              View presentation slides →
            </button>
          </div>
        </>
      ),
    },
    {
      title: "Sustainable Kettle",
      tag: "Sustainable Design",
      body: (
        <>
          <div>
            <p className="p-lead">3 years plastic. 30 years bronze.</p>
            <p className="p-note">
              The reference product yellows, breaks and gets thrown away. The new one boils for 30
              years — and when you're done, you return it for a discount.
            </p>
            <Quote>
              "Bronze develops a patina over time — the product becomes more unique the longer it's
              used."
            </Quote>
            <Stats
              items={[
                ["30%", "lower CO₂/yr"],
                ["82%", "lower eco cost/yr"],
                ["10×", "longer lifespan"],
              ]}
            />
          </div>
          <div>
            <Field label="Brief">
              Investigate and redesign a budget kettle from a sustainable, circular perspective — from
              linear consumer product to long-lived quality product.
            </Field>
            <Field label="Problem">
              The reference product (Clas Ohlson, 149 SEK) was estimated to have a 3-year lifespan —
              plastic casing that yellows, difficult to repair, manufactured in China.
            </Field>
            <Field label="Solution">
              Bronze body with stainless steel inner wall, induction base and handle in Swedish birch.
              Manufactured in Germany. Return-deposit system for circular lifecycle.
            </Field>
            <Field label="Tools">
              Granta EduPack · EcoAudit · EcoCost · LCA · TNS 4 system conditions
            </Field>
            <img
              src={media.kettle}
              alt="Sustainable kettle"
              className="p-img"
              width={1600}
              height={900}
              loading="lazy"
              style={{ height: "auto" }}
            />
          </div>
        </>
      ),
    },
    {
      title: "Innovative Grocery Carrier",
      tag: "Product Design",
      body: (
        <>
          <div>
            <p className="p-lead">Broke. No car. Always rushing.</p>
            <p className="p-note">
              Lives in a flat. Shops spontaneously after work. Takes public transport. Has neither
              space nor time for a bulky bag.
            </p>
            <Stats
              items={[
                ["20–35", "target age"],
                ["4", "carry modes"],
                ["18", "concepts"],
              ]}
            />
            <Slider slides={bagSlides} label="Grocery carrier" />
          </div>
          <div>
            <Field label="Brief">
              Develop an innovative product for transporting groceries from the store to home —
              without a car — for young adults early in their working lives.
            </Field>
            <Field label="Problem">
              The target group relies on public transport, cycling and walking. Existing bags lack the
              ergonomics, adaptability and aesthetic that suits an active urban lifestyle.
            </Field>
            <Field label="Solution">
              The Triangle — a volume-adjustable bag with a triangular form and four carry modes: tote,
              backpack, shoulder bag and duffel. Insulated outer pocket, adjustable straps and
              collapsible base.
            </Field>
            <Field label="Method">
              Braindrawing · Brainstorming · Morphological matrix · Elimination matrix · Pugh matrix ·
              User interviews · Physical prototype
            </Field>
            <Field label="Team">
              Amanda Gavelin, Artur Rekstad, Sonja Bergman, Linnea Landin, Dan Wester
            </Field>
          </div>
        </>
      ),
    },
    {
      title: "Ergonomics, TV Remote",
      tag: "Ergonomics",
      body: (
        <>
          <div>
            <Quote attr="Interviewed user">
              "I don't understand the difference between the back, home and overview buttons."
            </Quote>
            <Quote attr="Interviewed user" dim>
              "There are too many buttons."
            </Quote>
            <Stats
              items={[
                ["63.7", "lux — evening"],
                ["482", "lux — midday"],
                ["4", "users interviewed"],
              ]}
            />
          </div>
          <div>
            <Field label="Brief">
              Identify and analyse the central ergonomic aspects of the TV remote and develop design
              proposals for improved interaction.
            </Field>
            <Field label="Problem">
              Users didn't understand unfamiliar buttons, experienced the interface as overly complex,
              and struggled to see buttons in dark environments — the most common usage context.
            </Field>
            <Field label="Solution">
              Three redesign proposals: backlit buttons with transparent icons, elevated tactile
              feedback, and a reduced interface with 5–10 buttons where rarely-used functions move to
              the TV menu.
            </Field>
            <Field label="Method">
              Usage study · Interviews · Observations · HTA · UTA · PEPA · Light level measurement
            </Field>
            <Field label="Course">MMT011 — Ergonomics, Chalmers University of Technology</Field>
          </div>
        </>
      ),
    },
    {
      title: "Product Semiotics, Speaker",
      tag: "CAD / Semiotics",
      body: (
        <>
          <div>
            <p className="p-lead">Cold. Ambitious. Prestige.</p>
            <p className="p-note">
              Jenny, 42, programme director at TV4. Power-driven and structured — the speaker is a
              centrepiece that commands the room and signals something beyond its technology.
            </p>
            <img
              src={media.speaker}
              alt="Speaker"
              className="p-img"
              loading="lazy"
              style={{ maxHeight: 280, objectFit: "contain" }}
            />
          </div>
          <div>
            <Field label="Brief">
              Design a persona-driven speaker using a product semiotic approach — from sign analysis
              and archetype to CAD modelling and rendering.
            </Field>
            <Field label="Solution">
              Concept 3, "The Penguin" — an upward-reaching body of revolution in dark metal with mesh
              grille and silver blades. A sculptural statement that dominates a room and evokes
              high-rises and city energy.
            </Field>
            <Field label="Tools">
              Alias · VRED · Sign analysis · Artefact board · Mood board · Expression board ·
              Interviews
            </Field>
            <Field label="Course">Product Semiotics, Chalmers University of Technology</Field>
          </div>
        </>
      ),
    },
    {
      title: "Design & User Adaptation",
      tag: "Design Process",
      body: (
        <>
          <div>
            <Field label="Brief">
              Design a user-adapted storage solution for Styrsöbolaget's gangways in Gothenburg's
              southern archipelago — gangways that in strong winds blow into the water, requiring
              costly retrieval.
            </Field>
            <Field label="Problem">
              The gangways were stored loosely on the quayside without securing. Existing market
              solutions did not meet requirements around space efficiency, portability and weather
              robustness.
            </Field>
            <Field label="Process">
              Iterative design process with observations and interviews with deck crew, morphological
              matrix, elimination matrix, mock-ups and CAD modelling.
            </Field>
            <Field label="Tools">
              Interviews · Observations · WBS · GANTT · Morphological matrix · Elimination matrix · CAD
              · A1 poster
            </Field>
            <Field label="Course">MMF274 — Design and User Adaptation, Chalmers</Field>
            <p className="p-quote" style={{ marginTop: "1.2rem" }}>
              "It needs to be fast. We want them to sink."
              <span className="attr">Deck crew &amp; Västtrafik, user interviews</span>
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div className="mono" style={{ marginBottom: ".6rem" }}>
              A1 poster — click to expand
            </div>
            <button
              type="button"
              className="p-zoom"
              aria-label="Expand the A1 poster"
              onClick={() => setModal("poster")}
            >
              <img
                src={media.poster}
                alt="D&A Poster"
                className="p-img"
                loading="lazy"
                style={{ maxHeight: 560, width: "auto", maxWidth: "100%", objectFit: "contain" }}
              />
            </button>
          </div>
        </>
      ),
    },
    {
      title: "Generative Design of Climbing Holds",
      tag: "Bachelor Thesis · 2026",
      body: (
        <>
          <div>
            <p className="p-lead">AI. Holds. Climbing.</p>
            <Quote>
              "Can generative design and topology optimisation replace manual sculpting of climbing
              holds?"
            </Quote>
            <p className="p-note" style={{ margin: "1rem 0 1.2rem" }}>
              Traditional hold manufacturing requires hand-forming, casting and iterative finishing. We
              investigated whether an AI-driven pipeline can generate geometrically varied and
              structurally valid holds.
            </p>
            <Stats
              items={[
                ["300+", "scanned holds"],
                ["52.7%", "recognition rate"],
                ["34%", "material saved"],
              ]}
            />
            <Slider
              slides={kandImages.map((k) => k.src)}
              label="Climbing holds thesis"
              style={{ marginTop: "1.4rem" }}
              slideStyle={{ aspectRatio: "1/1.2" }}
              onSlideClick={setKandIndex}
            />
          </div>
          <div>
            <Field label="Brief">
              Investigate whether generative design, topology optimisation and additive manufacturing
              can be integrated into a structured pipeline for climbing hold production.
            </Field>
            <Field label="Method">
              Two generative methods: retrieval-based generation via latent space interpolation, and
              Latent Representation Learning with a PointNet++ encoder and FoldingNet decoder.
              Generated holds exported to CAD via Blender, topology-optimised in MATLAB and
              manufactured using SLS printing.
            </Field>
            <Field label="Results">
              Pipeline generates geometrically coherent holds with 88–93% reconstruction quality.
              Topology optimisation reduced material volume by 34% at safety factor 1.72. SLS-printed
              holds withstood dynamic loads of 105 kg without deformation.
            </Field>
            <Field label="Tools">
              Python · PyTorch · PointNet++ · Blender · MATLAB · Artec EVA 3D scanner · SLS printer ·
              FEM analysis
            </Field>
            <Field label="Team">
              Linus Andersson, Karin Cognell, Artur Rekstad, Klara Strandberg, Thea Söderstjerna,
              Adrian Warg
            </Field>
          </div>
        </>
      ),
    },
  ];

  const kand = kandIndex === null ? undefined : kandImages[kandIndex];

  return (
    <section id="projects">
      <div className="s-label">
        <span className="mono">Projects</span>
        <div className="rule" />
        <span className="mono">{String(projects.length).padStart(2, "0")}</span>
      </div>
      <div className="index-list">
        {projects.map((p, i) => {
          const open = openIndex === i;
          return (
            <div
              className={open ? "p-row open" : "p-row"}
              key={p.title}
              ref={(el) => {
                rows.current[i] = el;
              }}
            >
              <button
                type="button"
                className="p-head"
                aria-expanded={open}
                aria-controls={`project-body-${i}`}
                onClick={() => toggle(i)}
              >
                <span className="p-i">{String(i + 1).padStart(2, "0")}</span>
                <span className="p-title">{p.title}</span>
                <span className="p-tag">{p.tag}</span>
                <span className="p-plus" aria-hidden="true">
                  +
                </span>
              </button>
              <div className="p-body" id={`project-body-${i}`}>
                <div className="p-body-inner">{p.body}</div>
              </div>
            </div>
          );
        })}
      </div>

      {modal === "poster" ? (
        <div
          className="modal"
          style={{ background: "oklch(0 0 0 / 0.92)" }}
          role="dialog"
          aria-modal="true"
          aria-label="A1 poster"
          onClick={() => setModal(null)}
        >
          <img src={media.posterFull} alt="D&A Poster" />
        </div>
      ) : null}

      {modal === "mecenat" ? (
        <div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-label="Mecenat presentation slides"
          onClick={() => setModal(null)}
        >
          <div
            style={{ position: "relative", width: "90vw", maxWidth: 800, cursor: "default" }}
            onClick={(e) => e.stopPropagation()}
          >
            <Slider slides={mecenatSlides} label="Mecenat slide" plain style={{ marginTop: 0 }} />
          </div>
          <p className="modal-hint">click anywhere to close</p>
        </div>
      ) : null}

      {kand && kandIndex !== null ? (
        <Lightbox
          images={kandImages.map((k) => k.full)}
          index={kandIndex}
          caption={`${kand.cap} · ${kandIndex + 1} / ${kandImages.length}`}
          onShift={shiftKand}
          onClose={closeKand}
        />
      ) : null}
    </section>
  );
}
