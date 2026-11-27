import { motion } from 'motion/react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { Container } from '@/components/ui/Container';
import { CountUp } from '@/components/ui/CountUp';
import { DottedMap, type Marker } from '@/components/ui/DottedMap';

const stats = [
  { country: 'India', percent: 7, highlight: true },
  { country: 'USA', percent: 56 },
  { country: 'Japan', percent: 30 },
  { country: 'UK', percent: 22 },
];

type MarketMarker = Marker & {
  country: string;
  percent: number;
  highlight?: boolean;
};

const mapMarkers: MarketMarker[] = [
  { lat: 28.6139, lng: 77.209, size: 1.1, country: 'India', percent: 7, highlight: true },
  { lat: 38.9072, lng: -77.0369, size: 0.8, country: 'USA', percent: 56 },
  { lat: 35.6762, lng: 139.6503, size: 0.8, country: 'Japan', percent: 30 },
  { lat: 51.5072, lng: -0.1276, size: 0.8, country: 'UK', percent: 22 },
];

export default function GapSection() {
  const reduced = useReducedMotion();

  return (
    <section className="py-24 bg-[var(--color-surface)]">
      <Container>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Copy */}
          <div>
            <span className="text-mono text-[var(--color-brand)] inline-flex items-center gap-2 mb-3">
              <span className="w-6 h-px bg-[var(--color-brand)]" />
              02 / 06 — The opportunity
            </span>
            <h2 className="text-h2 mb-6">
              Roughly 1 in 14 Indians invests.
              <br />
              <em className="text-[var(--color-brand)] not-italic">The rest are still guessing.</em>
            </h2>
            <p className="text-[var(--color-text-muted)] leading-relaxed mb-4">
              Market participation in India is growing — but millions of people watch from the sidelines, 
              unsure where to start. That gap is closing. The question is whether you're on the right side of it.
            </p>

            {/* Stat callouts */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {stats.map((s) => (
                <motion.div
                  key={s.country}
                  initial={{ opacity: 0, y: reduced ? 0 : 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  className={`p-4 rounded-xl border ${s.highlight ? 'border-[var(--color-brand)]/40 bg-[var(--color-brand)]/5' : 'border-[var(--color-border)] bg-[var(--color-bg)]'}`}
                >
                  <p className="text-mono text-[var(--color-text-muted)] text-xs mb-1">{s.country}</p>
                  <p className={`text-3xl font-bold font-mono ${s.highlight ? 'text-[var(--color-brand)]' : 'text-[var(--color-text)]'}`}>
                    <CountUp end={s.percent} suffix="%" />
                  </p>
                </motion.div>
              ))}
            </div>
            <p className="text-xs text-[var(--color-text-muted)] mt-4 font-mono">
              Figures as provided by Staple Trading Academy.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: reduced ? 1 : 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="bg-[var(--color-bg)] rounded-2xl border border-[var(--color-border)] p-6 overflow-hidden"
          >
            <p className="text-mono text-[var(--color-text-muted)] text-xs mb-4">Demat account penetration by country</p>
            <div className="relative w-full aspect-[2/1]">
              <DottedMap
                aria-label="World map showing demat account penetration by country"
                role="img"
                className="text-[var(--color-text-muted)]"
                mapSamples={5000}
                dotColor="var(--color-text-muted)"
                dotOpacity={0.85}
                markerColor="var(--color-brand)"
                dotRadius={0.3}
                markers={mapMarkers}
                renderMarkerOverlay={({ marker, x, y }) => (
                  <>
                    <line
                      x1={x}
                      y1={y - 1.5}
                      x2={x}
                      y2={y - 4.5}
                      stroke={marker.highlight ? 'var(--color-brand)' : 'var(--color-text-muted)'}
                      strokeWidth={0.35}
                      strokeDasharray="0.5 0.5"
                    />
                    <text
                      x={x}
                      y={y - 5.5}
                      textAnchor="middle"
                      fontFamily="monospace"
                      fontSize={4.3}
                      fontWeight={700}
                      fill={marker.highlight ? 'var(--color-brand)' : 'var(--color-text-muted)'}
                    >
                      {marker.country} {marker.percent}%
                    </text>
                  </>
                )}
              />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
