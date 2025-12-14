import { NameRow } from './nameModel';

/**
 * Build A-Z index map for fast filtering by first letter
 */
export function indexByLetter(names: NameRow[]): Map<string, NameRow[]> {
  const index = new Map<string, NameRow[]>();

  // Initialize A-Z
  for (let i = 65; i <= 90; i++) {
    index.set(String.fromCharCode(i), []);
  }

  names.forEach((name) => {
    const firstLetter = name.englishLower.charAt(0).toUpperCase();
    if (/[A-Z]/.test(firstLetter)) {
      const list = index.get(firstLetter);
      if (list) {
        list.push(name);
      }
    }
  });

  return index;
}

