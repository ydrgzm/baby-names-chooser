/**
 * Best-effort Arabic normalization for search
 * - Removes common diacritics (tashkeel)
 * - Normalizes alef variants
 * - Normalizes yaa/taa marbuta variants
 */
export function normalizeArabic(text: string): string {
  if (!text) return '';

  let normalized = text;

  // Remove common Arabic diacritics (tashkeel)
  const diacritics = [
    '\u064B', // Fathatan
    '\u064C', // Dammatan
    '\u064D', // Kasratan
    '\u064E', // Fatha
    '\u064F', // Damma
    '\u0650', // Kasra
    '\u0651', // Shadda
    '\u0652', // Sukun
    '\u0653', // Maddah
    '\u0654', // Hamza Above
    '\u0655', // Hamza Below
    '\u0656', // Subscript Alef
    '\u0657', // Inverted Damma
    '\u0658', // Mark Noon Ghunna
    '\u0670', // Superscript Alef
  ];

  diacritics.forEach((diacritic) => {
    normalized = normalized.replace(new RegExp(diacritic, 'g'), '');
  });

  // Normalize alef variants to plain alef
  normalized = normalized
    .replace(/[\u0622\u0623\u0625\u0671]/g, '\u0627') // آ أ إ ٱ -> ا
    .replace(/\u0649/g, '\u064A') // ى -> ي (alef maksura to yaa)
    .replace(/\u0629/g, '\u0647'); // ة -> ه (taa marbuta to haa)

  return normalized.trim();
}

