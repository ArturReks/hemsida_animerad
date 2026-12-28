import { useCallback, useEffect, useState, type CSSProperties, type ReactNode } from "react";

import { bagSlides, kandImages, mecenatSlides, media } from "@/assets/media";
import { Lightbox } from "./Lightbox";
import { Duo, HalftoneEdge, Lines } from "./Motion";
import { Slider } from "./Slider";

type Quote = { text: string; by?: string };
type Project = {
  id: string;
  /** Plain title, used for labels and the index. */
  name: string;
  title: ReactNode[];
  tag: string;
  chip?: string;
  lead?: string;
  note?: string;
  stats?: [string, string][];
  quotes?: Quote[];
  fields: [string, string][];
  layout: "bleed" | "split" | "wide" | "object" | "type";
  rev?: boolean;
  bg: string;
  fg: string;
  ac: string;
  /** Background colour of whatever follows, for the halftone edge. */
  next: string;
};

const PROJECTS: Project[] = [
  {
    id: "climbing-holds",
    name: "Generative Design of Climbing Holds",
    title: ["Generative", <em key="e">design of</em>, "climbing holds"],
    tag: "Bachelor thesis",
    chip: "2026",
    lead: "Can generative design and topology optimisation replace manual sculpting of climbing holds?",
    note: "Traditional hold manufacturing requires hand-forming, casting and iterative finishing. We investigated whether an AI-driven pipeline can generate geometrically varied and structurally valid holds.",
    stats: [
      ["300+", "scanned holds"],
      ["52.7%", "recognition rate"],
      ["34%", "material saved"],
    ],
    fields: [
      ["Brief", "Investigate whether generative design, topology optimisation and additive manufacturing can be integrated into a structured pipeline for climbing hold production."],
      ["Method", "Two generative methods: retrieval-based generation via latent space interpolation, and Latent Representation Learning with a PointNet++ encoder and FoldingNet decoder. Generated holds exported to CAD via Blender, topology-optimised in MATLAB and manufactured using SLS printing."],
      ["Results", "Pipeline generates geometrically coherent holds with 88–93% reconstruction quality. Topology optimisation reduced material volume by 34% at safety factor 1.72. SLS-printed holds withstood dynamic loads of 105 kg without deformation."],
      ["Tools", "Python · PyTorch · PointNet++ · Blender · MATLAB · Artec EVA 3D scanner · SLS printer · FEM analysis"],
      ["Team", "Linus Andersson, Karin Cognell, Artur Rekstad, Klara Strandberg, Thea Söderstjerna, Adrian Warg"],
    ],
    layout: "bleed",
    bg: "var(--ink)",
    fg: "var(--haze)",
    ac: "var(--acid)",
    next: "var(--ultra)",
  },
  {
    id: "gangway",
    name: "Gangway Storage for Styrsöbolaget",
    title: ["Gangway", "storage for", <em key="e">Styrsöbolaget</em>],
    tag: "Design & user adaptation",
    chip: "MMF274",
    lead: "When the wind picks up, the gangways end up in the sea.",
    stats: [
      ["7", "expert interviews"],
      ["30′", "minutes each"],
    ],
    quotes: [{ text: "It needs to be fast. We want them to sink.", by: "Deck crew & Västtrafik, user interviews" }],
    fields: [
      ["Brief", "Design a user-adapted storage solution for Styrsöbolaget's gangways in Gothenburg's southern archipelago — gangways that in strong winds blow into the water, requiring costly retrieval."],
      ["Problem", "The gangways were stored loosely on the quayside without securing. Existing market solutions did not meet requirements around space efficiency, portability and weather robustness."],
      ["Process", "Iterative design process informed by seven expert interviews and observations with deck crew. Concepts were developed and selected with morphological and elimination matrices, then refined with mock-ups and CAD."],
      ["Tools", "Interviews · Observations · WBS · GANTT · Morphological matrix · Elimination matrix · CAD · A1 poster"],
      ["Course", "MMF274 — Design and User Adaptation, Chalmers"],
    ],
    layout: "split",
    bg: "var(--ultra)",
    fg: "var(--haze)",
    ac: "var(--acid)",
    next: "var(--night)",
  },
  {
    id: "kettle",
    name: "Sustainable Kettle",
    title: ["Sustainable", <em key="e">kettle</em>],
    tag: "Sustainable design",
    lead: "3 years plastic. 30 years bronze.",
    note: "The reference product yellows, breaks and gets thrown away. The new one boils for 30 years — and when you're done, you return it for a discount.",
    stats: [
      ["30%", "lower CO₂/yr"],
      ["82%", "lower eco cost/yr"],
      ["10×", "longer lifespan"],
    ],
    quotes: [{ text: "Bronze develops a patina over time — the product becomes more unique the longer it's used." }],
    fields: [
      ["Brief", "Investigate and redesign a budget kettle from a sustainable, circular perspective — from linear consumer product to long-lived quality product."],
      ["Problem", "The reference product (Clas Ohlson, 149 SEK) was estimated to have a 3-year lifespan — plastic casing that yellows, difficult to repair, manufactured in China."],
      ["Solution", "Bronze body with stainless steel inner wall, induction base and handle in Swedish birch. Manufactured in Germany. Return-deposit system for circular lifecycle."],
      ["Tools", "Granta EduPack · EcoAudit · EcoCost · LCA · TNS 4 system conditions"],
    ],
    layout: "object",
    bg: "var(--night)",
    fg: "var(--haze)",
    ac: "var(--coral)",
    next: "var(--coral)",
  },
  {
    id: "grocery-carrier",
    name: "Innovative Grocery Carrier",
    title: ["Innovative", "grocery", <em key="e">carrier</em>],
    tag: "Product design",
    lead: "Broke. No car. Always rushing.",
    note: "Lives in a flat. Shops spontaneously after work. Takes public transport. Has neither space nor time for a bulky bag.",
    stats: [
      ["20–35", "target age"],
      ["4", "carry modes"],
      ["18", "concepts"],
    ],
    fields: [
      ["Brief", "Develop an innovative product for transporting groceries from the store to home — without a car — for young adults early in their working lives."],
      ["Problem", "The target group relies on public transport, cycling and walking. Existing bags lack the ergonomics, adaptability and aesthetic that suits an active urban lifestyle."],
      ["Solution", "The Triangle — a volume-adjustable bag with a triangular form and four carry modes: tote, backpack, shoulder bag and duffel. Insulated outer pocket, adjustable straps and collapsible base."],
      ["Method", "Braindrawing · Brainstorming · Morphological matrix · Elimination matrix · Pugh matrix · User interviews · Physical prototype"],
      ["Team", "Amanda Gavelin, Artur Rekstad, Sonja Bergman, Linnea Landin, Dan Wester"],
    ],
    layout: "wide",
    bg: "var(--coral)",
    fg: "var(--ink)",
    ac: "var(--ultra)",
    next: "var(--haze)",
  },
  {
    id: "mecenat",
    name: "Mecenat, Usability Redesign",
    title: ["Mecenat,", <em key="e">usability</em>, "redesign"],
    tag: "UX / Usability",
    lead: "Cluttered. Ad-heavy. Unused.",
    stats: [
      ["34%", "faster tasks"],
      ["66%", "preferred redesign"],
      ["6", "participants"],
    ],
    quotes: [
      { text: "Games? What are you talking about?", by: "Test participant, FFP1" },
      { text: "It feels like an ad platform, not fun to use.", by: "Test participant, FFP6" },
    ],
    fields: [
      ["Brief", "Investigate and improve the usability of the Mecenat student app — a tool for student discounts, student ID and student lifestyle content."],
      ["Problem", "User testing showed the app felt cluttered and advertisement-heavy. Student ID and discounts were recognised by all, but games (0%) and tips (6%) were barely discovered."],
      ["Solution", "Redesign of the home screen, campaign page and menu structure focusing on clearer information hierarchy and improved guessability."],
      ["Tools", "Figma · User interviews · Formative & summative evaluation · A/B testing"],
      ["Team", "Sonja Bergman, Silja Kuang, Karin Lindgren, Artur Rekstad, Amelie Russberg"],
    ],
    layout: "split",
    rev: true,
    bg: "var(--haze)",
    fg: "var(--ink)",
    ac: "var(--ultra)",
    next: "var(--ink)",
  },
  {
    id: "speaker",
    name: "Product Semiotics, Speaker",
    title: ["Product", <em key="e">semiotics,</em>, "speaker"],
    tag: "CAD / Semiotics",
    lead: "Cold. Ambitious. Prestige.",
    note: "Jenny, 42, programme director at TV4. Power-driven and structured — the speaker is a centrepiece that commands the room and signals something beyond its technology.",
    fields: [
      ["Brief", "Design a persona-driven speaker using a product semiotic approach — from sign analysis and archetype to CAD modelling and rendering."],
      ["Solution", "Concept 3, \"The Penguin\" — an upward-reaching body of revolution in dark metal with mesh grille and silver blades. A sculptural statement that dominates a room and evokes high-rises and city energy."],
      ["Tools", "Alias · VRED · Sign analysis · Artefact board · Mood board · Expression board · Interviews"],
      ["Course", "Product Semiotics, Chalmers University of Technology"],
    ],
    layout: "bleed",
    bg: "var(--ink)",
    fg: "var(--haze)",
    ac: "var(--coral)",
    next: "var(--haze)",
  },
  {
    id: "tv-remote",
    name: "Ergonomics, TV Remote",
    title: ["Ergonomics,", <em key="e">TV remote</em>],
    tag: "Ergonomics",
    chip: "MMT011",
    lead: "Too many buttons, and hard to see in the dark.",
    quotes: [
      { text: "I don't understand the difference between the back, home and overview buttons.", by: "Interviewed user" },
      { text: "There are too many buttons.", by: "Interviewed user" },
    ],
    fields: [
      ["Brief", "Identify and analyse the central ergonomic aspects of the TV remote and develop design proposals for improved interaction."],
      ["Problem", "Users didn't understand unfamiliar buttons, experienced the interface as overly complex, and struggled to see buttons in dark environments — the most common usage context."],
      ["Solution", "Three redesign proposals: backlit buttons with transparent icons, elevated tactile feedback, and a reduced interface with 5–10 buttons where rarely-used functions move to the TV menu."],
      ["Method", "Usage study · Interviews · Observations · HTA · UTA · PEPA · Light level measurement"],
      ["Course", "MMT011 — Ergonomics, Chalmers University of Technology"],
    ],
    layout: "type",
    bg: "var(--haze)",
    fg: "var(--ink)",
    ac: "var(--ultra)",
    next: "var(--ultra)",
  },
];

export const PROJECT_INDEX = PROJECTS.map((p) => ({ id: p.id, name: p.name, tag: p.tag }));

type Modal = "mecenat" | "poster" | null;

export function Projects() {
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [modal, setModal] = useState<Modal>(null);
  const [kandIndex, setKandIndex] = useState<number | null>(null);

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
  const kand = kandIndex === null ? undefined : kandImages[kandIndex];

  /** The large visual each project leads with. */
  function media_(p: Project): ReactNode {
    switch (p.id) {
      case "climbing-holds":
        return (
          <div className="feat-bg" aria-hidden="true">
            <Duo src={kandImages[0]?.full ?? ""} alt="" mode="static" className="zoom" style={{ "--duo-light": "var(--haze)" } as CSSProperties} />
          </div>
        );
      case "speaker":
        return (
          <div className="feat-bg" aria-hidden="true">
            <Duo src={media.speaker} alt="" mode="static" className="zoom" style={{ "--duo-light": "var(--ultra)" } as CSSProperties} />
          </div>
        );
      case "gangway":
        return (
          <div className="feat-media">
            <button
              type="button"
              className="poster-btn"
              aria-label="Expand the A1 poster"
              data-cursor="Expand"
              data-rv="clip"
              onClick={() => setModal("poster")}
            >
              <img src={media.poster} alt="A1 poster for the gangway storage project, titled Fångst" loading="lazy" width={1200} height={1699} />
            </button>
          </div>
        );
      case "kettle":
        return (
          <div className="feat-media">
            <div className="halo dots" aria-hidden="true" />
            <img src={media.kettle} alt="Render of the bronze kettle" width={1600} height={900} loading="lazy" />
          </div>
        );
      case "grocery-carrier":
        return (
          <div className="feat-media" data-rv="clip">
            <Slider slides={bagSlides} label="Grocery carrier" />
          </div>
        );
      case "mecenat":
        return (
          <div className="feat-media">
            <div className="fan" data-cursor="Slides">
              {mecenatSlides.slice(0, 3).map((src, i) => (
                <button
                  type="button"
                  key={src}
                  aria-label={i === 0 ? "View presentation slides" : `View presentation slides, slide ${i + 1}`}
                  onClick={() => setModal("mecenat")}
                >
                  <img src={src} alt="" loading="lazy" width={1600} height={1131} />
                </button>
              ))}
            </div>
          </div>
        );
      case "tv-remote":
        return (
          <div className="lux">
            <div className="moon dots" aria-hidden="true" />
            <span className="big display">63.7</span>
            <div className="vs">
              <span className="label">lux — evening</span>
              <span className="label dim">vs 482 lux at midday</span>
              <span className="label dim">4 users interviewed</span>
            </div>
          </div>
        );
      default:
        return null;
    }
  }

  /** Extra imagery shown inside the opened story. */
  function storyMedia(p: Project): ReactNode {
    if (p.id === "climbing-holds") {
      return (
        <div className="story-media strip">
          {kandImages.map((k, i) => (
            <button
              type="button"
              key={k.src}
              aria-label={`Enlarge Climbing holds thesis image ${i + 1}`}
              data-cursor="Zoom"
              onClick={() => setKandIndex(i)}
            >
              <Duo src={k.src} alt={k.cap} mode="hover" />
              <span className="label dim">{k.cap}</span>
            </button>
          ))}
        </div>
      );
    }
    if (p.id === "speaker") {
      return (
        <div className="story-media">
          <img src={media.speaker} alt="Speaker" loading="lazy" width={1276} height={715} style={{ width: "100%", height: "auto", display: "block" }} />
        </div>
      );
    }
    return null;
  }

  return (
    <>
      {PROJECTS.map((p, i) => {
        const isOpen = open[p.id] === true;
        const style = { "--bg": p.bg, "--fg": p.fg, "--ac": p.ac, "--next": p.next } as CSSProperties;
        const cls = ["feat", p.layout, p.rev ? "rev" : "", i % 2 === 1 ? "num-left" : ""].filter(Boolean).join(" ");
        const storyId = `story-${p.id}`;
        return (
          <article className={cls} style={style} id={`project-${p.id}`} key={p.id} data-p="">
            {p.layout === "bleed" ? media_(p) : null}
            <span className="feat-num display stroke plx" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="feat-grid">
              <header className="feat-head">
                <div className="feat-kick label" data-rv="up">
                  <span>
                    {String(i + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}
                  </span>
                  <span>{p.tag}</span>
                  {p.chip ? <span className="chip">{p.chip}</span> : null}
                </div>
                <Lines as="h3" className="feat-title display" lines={p.title} label={p.name} />
                {p.lead ? (
                  <p className="feat-lead" data-rv="up" style={{ "--d": "0.15s" } as CSSProperties}>
                    {p.lead}
                  </p>
                ) : null}
                {p.note ? (
                  <p className="feat-note dim" data-rv="up" style={{ "--d": "0.25s" } as CSSProperties}>
                    {p.note}
                  </p>
                ) : null}
              </header>
              {p.layout !== "bleed" ? media_(p) : null}
              {p.stats ? (
                <div className="stats">
                  {p.stats.map(([n, l], k) => (
                    <div className="stat" key={l} data-rv="up" style={{ "--d": `${k * 0.1}s` } as CSSProperties}>
                      <span className="n">{n}</span>
                      <span className="l label">{l}</span>
                    </div>
                  ))}
                </div>
              ) : null}
              <div className="feat-actions">
                <button
                  type="button"
                  className="project-action feat-toggle"
                  aria-expanded={isOpen}
                  aria-controls={storyId}
                  aria-label={`${isOpen ? "Close" : "Read"} the story: ${p.name}`}
                  onClick={() => setOpen((o) => ({ ...o, [p.id]: !isOpen }))}
                >
                  <span className="action-index" aria-hidden="true">{String(i + 1).padStart(2, "0")} /</span>
                  <span>{isOpen ? "Close the story" : "Read the story"}</span> <i aria-hidden="true">+</i>
                </button>
                {p.id === "mecenat" ? (
                  <button type="button" className="project-action presentation-action" aria-label="View presentation slides →" onClick={() => setModal("mecenat")}>
                    <span className="action-index" aria-hidden="true">08 /</span><span>View presentation slides</span><i aria-hidden="true">↗</i>
                  </button>
                ) : null}
              </div>
              <div className={isOpen ? "story open" : "story"} id={storyId}>
                <div>
                  <div className="story-in">
                    {p.quotes ? (
                      <div className="quotes">
                        {p.quotes.map((q) => (
                          <blockquote className="quote" key={q.text}>
                            {q.text}
                            {q.by ? <cite>{q.by}</cite> : null}
                          </blockquote>
                        ))}
                      </div>
                    ) : null}
                    <dl className={p.quotes ? "fields" : "fields full"}>
                      {p.fields.map(([k, v]) => (
                        <div className="field" key={k}>
                          <dt className="label">{k}</dt>
                          <dd>{v}</dd>
                        </div>
                      ))}
                    </dl>
                    {storyMedia(p)}
                  </div>
                </div>
              </div>
            </div>
            <HalftoneEdge to={p.next} />
          </article>
        );
      })}

      {modal === "poster" ? (
        <div className="modal" role="dialog" aria-modal="true" aria-label="A1 poster" onClick={() => setModal(null)}>
          <img src={media.posterFull} alt="A1 poster for the gangway storage project" />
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
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <Slider slides={mecenatSlides} label="Mecenat slide" plain />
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
    </>
  );
}
