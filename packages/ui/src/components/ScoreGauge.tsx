import type { Band } from '@lhs/contracts';
import { BAND_LABELS } from '../labels';
import { BAND_FLOORS, BAND_STYLE } from './bands';

const CX = 120;
const CY = 120;
const R = 96;
const WIDTH = 22;

/** Point on the arc for a score from 0 (left) to 100 (right). */
function point(score: number, radius = R): [number, number] {
  const angle = Math.PI * (1 - score / 100);
  return [CX + radius * Math.cos(angle), CY - radius * Math.sin(angle)];
}

function arc(from: number, to: number): string {
  const [x1, y1] = point(from);
  const [x2, y2] = point(to);
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${R} ${R} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

/** The bands from worst to best, as ranges on the 0 to 100 scale. */
const SEGMENTS = [...BAND_FLOORS].reverse().map((b, i, all) => ({ band: b.band, from: b.min, to: all[i + 1]?.min ?? 100 }));

export interface ScoreGaugeProps {
  score: number;
  band: Band;
  /** Compact version for cards and lists. */
  size?: 'large' | 'small';
}

/**
 * A half-circle gauge with the four bands marked and a marker at the score. The number and the
 * band word are always shown as text, so the colors are never the only signal.
 */
export function ScoreGauge({ score, band, size = 'large' }: ScoreGaugeProps) {
  const [mx, my] = point(score);
  const style = BAND_STYLE[band];
  const large = size === 'large';
  return (
    <figure className={large ? 'w-full max-w-sm' : 'w-40'} aria-label={`Health score ${score} out of 100: ${BAND_LABELS[band]}`} role="img">
      <svg viewBox="0 0 240 150" className="w-full overflow-visible" aria-hidden="true">
        {SEGMENTS.map((s) => (
          <path
            key={s.band}
            d={arc(s.from + (s.from === 0 ? 0 : 0.8), s.to - (s.to === 100 ? 0 : 0.8))}
            className={`${BAND_STYLE[s.band].stroke} fill-none`}
            strokeWidth={WIDTH}
            opacity={s.band === band ? 1 : 0.28}
          />
        ))}
        {large && [0, 40, 60, 80, 100].map((t) => {
          const [tx, ty] = point(t, R + WIDTH / 2 + 12);
          return <text key={t} x={tx} y={ty + 4} textAnchor="middle" className="fill-ink-muted text-[10px]">{t}</text>;
        })}
        <line x1={CX} y1={CY} x2={mx} y2={my} className="stroke-ink" strokeWidth={3} strokeLinecap="round" />
        <circle cx={CX} cy={CY} r={6} className="fill-ink" />
        <circle cx={mx} cy={my} r={9} className={`${style.svgFill} stroke-surface`} strokeWidth={3} />
      </svg>
      <figcaption className={`-mt-8 text-center ${large ? '' : '-mt-6'}`}>
        <span className={`block font-semibold leading-none tabular-nums ${style.ink} ${large ? 'text-7xl' : 'text-4xl'}`}>{score}</span>
        <span className={`mt-1 block text-ink-muted ${large ? 'text-sm' : 'text-xs'}`}>out of 100</span>
        <span className={`mt-2 inline-flex items-center gap-1.5 rounded-pill px-3 py-1 font-semibold ${style.tint} ${style.ink} ${large ? 'text-base' : 'text-xs'}`}>
          <span className={`h-2.5 w-2.5 rounded-full ${style.fill}`} aria-hidden="true" />
          {BAND_LABELS[band]}
        </span>
      </figcaption>
    </figure>
  );
}
