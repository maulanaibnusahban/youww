import { useRef } from "react";
import { useReducedMotion, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { journey } from "../data/journey.js";
import { useScrollProgress } from "../hooks/useScrollProgress.js";
import { BloomingFlowers } from "./ui/BloomingFlowers.jsx";
import { Container, Section } from "./ui/Layout.jsx";

const { letter } = journey;

function LetterLine({ children, className = "" }) {
  const line = useRef(null);
  const reduced = useReducedMotion();
  const progress = useScrollProgress(line, ["start .98", "start .68"]);
  const opacity = useTransform(progress, [0, 1], [0.62, 1]);
  const y = useTransform(progress, [0, 1], [18, 0]);

  return (
    <m.p ref={line} className={className} style={reduced ? undefined : { opacity, y }}>
      {children}
    </m.p>
  );
}

export function Letter() {
  const frame = useRef(null);
  const reduced = useReducedMotion();
  const progress = useScrollProgress(frame, ["start end", "start .55"]);
  const lineWidth = useTransform(progress, [0, 1], [0.18, 1]);

  return (
    <Section id="surat" tone="night" labelledBy="letter-title" className="grain-layer isolate">
      <Container className="relative py-section">
        <div ref={frame} className="relative border-y border-line-night border-t-transparent py-8 text-center sm:py-12 lg:py-16">
          <m.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-px h-px origin-center bg-line-night"
            style={reduced ? undefined : { scaleX: lineWidth }}
          />
          <h2 id="letter-title" className="sr-only">
            {letter.label}
          </h2>
          <div className="mx-auto max-w-[51ch] space-y-5 font-display text-copy-display font-medium sm:space-y-7">
            {letter.paragraphs.map((paragraph) => (
              <LetterLine key={paragraph}>{paragraph}</LetterLine>
            ))}
            <BloomingFlowers />
            <LetterLine className="border-t border-line-night pt-4 font-hand text-[clamp(1.35rem,3.5vw,1.9rem)] leading-snug text-silver">
              {letter.postscript}
            </LetterLine>
          </div>
        </div>
      </Container>
    </Section>
  );
}
