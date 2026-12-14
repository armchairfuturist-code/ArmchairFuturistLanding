"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useReducedMotion } from "motion/react";
import { shapeAt, stages } from "./scene";

const firstFrame = shapeAt(0);
const gridX = Array.from({ length: 17 }, (_, i) => 28 + i * 40);
const gridY = Array.from({ length: 9 }, (_, i) => 36 + i * 40);

export function HandoffDrawing() {
  const [stage, setStage] = useState(0);
  const [ready, setReady] = useState(false);
  const reduce = useReducedMotion();
  const current = useRef(0);
  const strands = useRef<(SVGPathElement | null)[]>([]);
  const motion = useRef<ReturnType<typeof animate> | null>(null);
  useEffect(() => { setReady(true); return () => motion.current?.stop(); }, []);
  useEffect(() => {
    if (!reduce) return;
    motion.current?.stop();
    paint(stage);
  }, [reduce, stage]);

  function paint(progress: number) {
    current.current = progress;
    shapeAt(progress).forEach((d, i) => strands.current[i]?.setAttribute("d", d));
  }

  function select(next: number) {
    if (next === stage) return;
    setStage(next);
    motion.current?.stop();
    if (reduce) paint(next);
    else motion.current = animate(current.current, next, { duration: 0.29, ease: [0.22, 1, 0.36, 1], onUpdate: paint });
  }

  return (
    <figure className="ms-figure" data-stage={stage} data-ready={ready || undefined} aria-labelledby="ms-figcaption">
      <div className="ms-plot" aria-hidden="true">
        <svg viewBox="0 0 710 392" fill="none" focusable="false">
          <g className="ms-grid">
            {gridX.map((x) => <path key={`x${x}`} d={`M${x} 36 V356`} />)}
            {gridY.map((y) => <path key={`y${y}`} d={`M28 ${y} H668`} />)}
          </g>
          <g className="ms-axis">
            <path d="M6 196 H704 M331 15 V377 M28 54 V36 H46 M650 36 H668 V54 M28 338 V356 H46 M650 356 H668 V338" />
            <circle cx="331" cy="196" r="128" />
            <circle cx="331" cy="196" r="95" />
          </g>
          <g className="ms-ticks">
            {gridX.map((x) => <path key={x} d={`M${x} 32 V40 M${x} 352 V360`} />)}
            <path d="M331 45 v18 M331 329 v18 M184 196 h18 M460 196 h18" />
          </g>
          <g className="ms-traces">
            {firstFrame.map((d, i) => (
              <path key={i} className={i === 7 ? "ms-lead" : i % 5 === 2 ? "ms-path" : undefined} d={d} ref={(node) => { strands.current[i] = node; }} />
            ))}
          </g>
          <g className="ms-review-mark">
            <circle cx="331" cy="196" r="36" />
            <path d="M320 196 h22 M331 185 v22" />
          </g>
          <g className="ms-destination">
            {[139, 196, 253].map((y) => <g key={y}><rect x="645" y={y - 9} width="18" height="18" rx="2" /><path d={`M649 ${y} l4 4 6-8`} /></g>)}
          </g>
        </svg>
      </div>
      <figcaption id="ms-figcaption" className="ms-caption">
        <div className="ms-readout">
          <h2>From rough notes to owned work.</h2>
        </div>
        <div className="ms-controls" role="group" aria-label="Trace how the work changes">
          {stages.map(({ title }, i) => (
            <button type="button" key={title} aria-pressed={stage === i} onClick={() => select(i)}>{title}</button>
          ))}
        </div>
        <div className="ms-explanation">
          <p className="ms-static">Check the AI’s draft. Then give the work a person who owns it.</p>
          <p role="status" className="ms-state">{stages[stage].detail}</p>
        </div>
      </figcaption>
    </figure>
  );
}
