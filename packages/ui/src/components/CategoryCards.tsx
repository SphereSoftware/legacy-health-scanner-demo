import type { ReactNode } from 'react';
import type { Category, CategoryScore } from '@lhs/contracts';
import { CATEGORY_LABELS, CATEGORY_QUESTIONS, categoryBandLabel } from '../labels';
import { plural } from '../format';
import { BAND_STYLE, bandOf } from './bands';

export interface CategoryCardsProps {
  categories: CategoryScore[];
  /** Wraps a card in a link, for apps that have category pages. */
  renderLink?: (category: Category, children: ReactNode) => ReactNode;
  /** "row": four across on wide screens. "grid": two by two, for narrower columns. */
  layout?: 'row' | 'grid';
}

/**
 * The four problem areas, each colored by its score with the band word as text.
 * An empty category says "Not checked", never 0 or 100.
 */
export function CategoryCards({ categories, renderLink, layout = 'row' }: CategoryCardsProps) {
  return (
    <ul className={`grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 ${layout === 'row' ? 'lg:grid-cols-4' : ''}`} aria-label="Scores by category">
      {categories.map((c) => {
        const band = c.score === null ? null : bandOf(c.score);
        const style = band ? BAND_STYLE[band] : null;
        const body = (
          <div className={`flex h-full flex-col gap-2 rounded-card border border-t-[6px] p-4 ${style ? `${style.tint} ${style.border}` : 'border-surface-3 bg-surface-2'}`}>
            <span className="text-sm font-semibold">{CATEGORY_LABELS[c.category]}</span>
            {c.score === null || !band || !style ? (
              <span className="text-2xl text-ink-muted">Not checked</span>
            ) : (
              <span className="flex items-baseline gap-2">
                <span className={`text-4xl font-semibold tabular-nums ${style.ink}`}>{c.score}</span>
                <span className={`text-sm font-semibold ${style.ink}`}>{categoryBandLabel(band, c.findingCount)}</span>
              </span>
            )}
            <span className="text-sm text-ink-muted">{CATEGORY_QUESTIONS[c.category]}</span>
            <span className="mt-auto text-sm font-semibold">
              {c.score === null ? 'Nothing in the export for these checks' : plural(c.findingCount, 'finding', 'findings')}
            </span>
          </div>
        );
        return <li key={c.category}>{renderLink ? renderLink(c.category, body) : body}</li>;
      })}
    </ul>
  );
}
