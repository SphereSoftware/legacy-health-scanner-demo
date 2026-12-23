import type { ReactNode } from 'react';
import type { Category, CategoryScore } from '@lhs/contracts';
import { CATEGORY_LABELS } from '../labels';
import { plural } from '../format';

export interface CategoryTilesProps {
  categories: CategoryScore[];
  /** Wraps a tile in a link, for apps that have category pages. */
  renderLink?: (category: Category, children: ReactNode) => ReactNode;
}

/** Five tiles. An empty category says "Not checked", never 0 or 100. */
export function CategoryTiles({ categories, renderLink }: CategoryTilesProps) {
  return (
    <ul className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 lg:grid-cols-5" aria-label="Scores by category">
      {categories.map((c) => {
        const body = (
          <div className="flex h-full flex-col gap-1 rounded-card border border-surface-3 bg-surface p-4">
            <span className="text-sm font-semibold">{CATEGORY_LABELS[c.category]}</span>
            {c.score === null ? (
              <span className="text-2xl text-ink-muted">Not checked</span>
            ) : (
              <span className="text-3xl font-semibold tabular-nums">{c.score}</span>
            )}
            <span className="mt-auto text-sm text-ink-muted">
              {c.score === null ? 'No input for these checks' : plural(c.findingCount, 'finding', 'findings')}
            </span>
          </div>
        );
        return <li key={c.category}>{renderLink ? renderLink(c.category, body) : body}</li>;
      })}
    </ul>
  );
}
