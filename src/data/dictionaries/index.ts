import type { Category, CategoryId } from './types';
import { ALL_CATEGORIES } from './categories';

export type { Category, CategoryId, WordEntry } from './types';
export { ALL_CATEGORIES } from './categories';

/** Fast lookup of a category by id. */
export const CATEGORY_BY_ID: ReadonlyMap<CategoryId, Category> = new Map(
  ALL_CATEGORIES.map((c) => [c.id, c]),
);

/** The full set of category ids, in display order. */
export const ALL_CATEGORY_IDS: readonly CategoryId[] = ALL_CATEGORIES.map((c) => c.id);
