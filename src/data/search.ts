import { NameRow } from './nameModel';

export type SearchMode = 'all' | 'english';

interface SearchOptions {
  query: string;
  names: NameRow[];
  mode: SearchMode;
}

/**
 * Search and rank names based on query
 * Ranking order:
 * 1. English starts-with
 * 2. English contains
 * 3. Arabic contains
 * 4. Meaning contains
 */
export function searchNames({ query, names, mode }: SearchOptions): NameRow[] {
  if (!query.trim()) return names;

  const queryLower = query.toLowerCase().trim();
  const results: { name: NameRow; rank: number }[] = [];

  names.forEach((name) => {
    let rank = 0;

    // Check English
    if (name.englishLower.startsWith(queryLower)) {
      rank = 1;
    } else if (name.englishLower.includes(queryLower)) {
      rank = 2;
    } else if (mode === 'all') {
      // Check Arabic (normalized)
      if (name.arabicNormalized.includes(queryLower) || name.arabic.includes(query)) {
        rank = 3;
      }
      // Check Urdu (normalized)
      else if (name.urduNormalized.includes(queryLower) || name.urdu.includes(query)) {
        rank = 4;
      }
      // Check meaning
      else if (name.meaningLower.includes(queryLower)) {
        rank = 5;
      }
    }

    if (rank > 0) {
      results.push({ name, rank });
    }
  });

  // Sort by rank, then alphabetically
  results.sort((a, b) => {
    if (a.rank !== b.rank) return a.rank - b.rank;
    return a.name.englishLower.localeCompare(b.name.englishLower);
  });

  return results.map((r) => r.name);
}

