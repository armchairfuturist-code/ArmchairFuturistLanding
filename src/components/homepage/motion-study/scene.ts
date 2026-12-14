export const stages = [
  { title: "Loose notes", detail: "Three people heard the plan. Nobody wrote down who would do it." },
  { title: "Human review", detail: "Check the AI’s draft against the notes. Keep the action. Flag the date it guessed." },
  { title: "Owned handoff", detail: "One action, one owner, and a clear check before the work goes out." },
] as const;

const strands = 15;
const stations = [0, 112, 225, 331, 442, 562, 710];
const wave = (i: number, j: number, strength: number) => Math.sin(i * 1.69 + j * 2.71) * strength;
const center = (i: number) => i - (strands - 1) / 2;

function ordinate(i: number, j: number, state: number) {
  const row = center(i);
  const raw = [190 + row * 10.4, 202 + row * 13 + wave(i, j, 15), 188 - row * 15 + wave(i, j, 73), 202 + (i % 3 - 1) * 51 + wave(i, j, 76), 199 - row * 7 + wave(i, j, 50), 201 + row * 11 + wave(i, j, 32), 196 + row * 15 + wave(i, j, 17)];
  const reviewed = [190 + row * 10.4, 202 + row * 11 + wave(i, j, 11), 191 - row * 7 + wave(i, j, 26), 196 + row * 2.1, 199 + row * 3.2, 199 + row * 8 + wave(i, j, 13), 196 + row * 13];
  const lane = Math.floor(i / 5) - 1;
  const wire = (i % 5) - 2;
  const handoff = [190 + row * 10.4, 194 + row * 8, 197 + row * 4.5, 196 + row * 2.15, 196 + lane * 42 + wire * 1.9, 196 + lane * 57 + wire * 1.9, 196 + lane * 57 + wire * 1.9];
  return (state === 0 ? raw : state === 1 ? reviewed : handoff)[j];
}

const formations = stages.map((_, state) => Array.from({ length: strands }, (_, i) =>
  stations.map((_, j) => ordinate(i, j, state)),
));

export function shapeAt(progress: number): string[] {
  const p = Math.min(2, Math.max(0, progress));
  const start = Math.min(1, Math.floor(p));
  const f = p - start;
  return formations[start].map((ys, i) => {
    const y = (j: number) => (ys[j] + (formations[start + 1][i][j] - ys[j]) * f).toFixed(1);
    return stations.map((x, j) => {
      if (j === 0) return `M${x} ${y(j)}`;
      const prev = stations[j - 1];
      const distance = x - prev;
      return `C${prev + distance * 0.48} ${y(j - 1)} ${x - distance * 0.48} ${y(j)} ${x} ${y(j)}`;
    }).join(" ");
  });
}
