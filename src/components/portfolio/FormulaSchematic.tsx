import type { ReactNode } from "react";

// Orthographic projection of real 3D coordinates; no simulated results or measured values.
function project(x: number, y: number, z: number) {
  return { x: 285 + x * 0.87 - z * 0.62, y: 260 + x * 0.28 + z * 0.35 - y };
}

function dot(x: number, y: number, z: number, key: string, accent = false, radius = 1.7): ReactNode {
  const p = project(x, y, z);
  return <circle key={key} cx={p.x} cy={p.y} r={radius} className={accent ? "point-accent" : "point-light"} />;
}

function box(x: number, y: number, z: number, w: number, h: number, d: number, key: string, accent = false) {
  const points: ReactNode[] = [];
  for (let u = 0; u <= w; u += 9) for (let v = 0; v <= d; v += 9) points.push(dot(x + u, y + h, z + v, `${key}-t-${u}-${v}`, accent));
  for (let u = 0; u <= w; u += 9) for (let v = 0; v <= h; v += 9) points.push(dot(x + u, y + v, z, `${key}-f-${u}-${v}`, accent));
  for (let u = 0; u <= d; u += 9) for (let v = 0; v <= h; v += 9) points.push(dot(x + w, y + v, z + u, `${key}-s-${u}-${v}`, accent, 1.2));
  return points;
}

const analysis: ReactNode[] = [];
for (let layer = 0; layer < 3; layer++) {
  for (let x = -170; x <= 170; x += 8) for (let z = -105; z <= 105; z += 8) {
    const stress = Math.exp(-((x / 85) ** 2 + (z / 62) ** 2));
    analysis.push(dot(x, 65 + layer * 23 - stress * 40, z, `a-${layer}-${x}-${z}`, layer === 2 && stress > 0.22, 1.1 + stress * 1.2));
  }
}
const press: ReactNode[] = [
  ...box(-165, -5, -70, 330, 25, 140, "base"),
  ...box(-160, 20, -45, 28, 245, 70, "left"),
  ...box(132, 20, -45, 28, 245, 70, "right"),
  ...box(-160, 245, -45, 320, 32, 70, "beam"),
  ...box(-16, 175, -12, 32, 70, 24, "piston", true),
  ...box(-48, 153, -38, 96, 22, 76, "ram", true),
  ...box(-115, 20, -45, 22, 52, 90, "support1"),
  ...box(93, 20, -45, 22, 52, 90, "support2"),
];
for (let x = -120; x <= 120; x += 7) for (let z = -65; z <= 65; z += 7) press.push(dot(x, 85 - 26 * (1 - (x / 120) ** 2), z, `panel-${x}-${z}`, true, 1.7));

/** Dimensional dot illustrations, deliberately labelled as illustrative rather than FEA output. */
export function FormulaSchematic() {
  return <>
    <svg className="formula-analysis" viewBox="0 0 600 400" aria-hidden="true">
      <g className="point-cloud">{analysis}</g>
      <g className="schematic-guides"><path d="M430 78V126M422 114L430 126L438 114 M90 290L390 388" /></g>
      <text x="420" y="65">LOAD</text><text x="65" y="355">FIBRE / CORE / STIFFNESS</text>
    </svg>
    <svg className="formula-test" viewBox="0 0 600 400" aria-hidden="true">
      <g className="point-cloud" transform="translate(55 90) scale(0.8)">{press}</g>
      <g className="schematic-guides"><path d="M485 110V250M477 238L485 250L493 238 M365 340H470V295" /></g>
      <text x="480" y="95">PRESS</text><text x="360" y="370">PANEL RESPONSE</text>
    </svg>
  </>;
}