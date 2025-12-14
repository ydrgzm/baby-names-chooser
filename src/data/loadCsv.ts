import Papa from 'papaparse';
import { Asset } from 'expo-asset';
import { NameRow, NamesData, Dataset } from './nameModel';
import { normalizeArabic } from './normalizeArabic';
import { indexByLetter } from './indexByLetter';

interface CsvRow {
  english_name?: string;
  arabic_name?: string;
  urdu_name?: string;
  meaning?: string;
  // Alternative headers
  Name?: string;
  'Arabic Name'?: string;
  'Urdu Name'?: string;
  Meaning?: string;
}

/**
 * Parse and validate CSV data into NameRow[]
 */
function parseAndValidate(
  csvText: string,
  dataset: Dataset
): NameRow[] {
  const parsed = Papa.parse<CsvRow>(csvText, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (header) => header.trim(),
  });

  const seen = new Set<string>();
  const results: NameRow[] = [];

  parsed.data.forEach((row) => {
    // Support both header formats
    const english = (row.english_name || row.Name || '').trim();
    const arabic = (row.arabic_name || row['Arabic Name'] || '').trim();
    const urdu = (row.urdu_name || row['Urdu Name'] || '').trim();
    const meaning = (row.meaning || row.Meaning || '').trim();

    if (!english) return; // Skip empty names

    const englishLower = english.toLowerCase();

    // De-duplicate by english name (case-insensitive)
    if (seen.has(englishLower)) return;
    seen.add(englishLower);

    results.push({
      id: `${dataset}:${englishLower}`,
      dataset,
      english,
      arabic,
      urdu,
      meaning,
      englishLower,
      arabicNormalized: normalizeArabic(arabic),
      urduNormalized: normalizeArabic(urdu), // Urdu uses similar script normalization
      meaningLower: meaning.toLowerCase(),
    });
  });

  // Sort by english name (case-insensitive)
  results.sort((a, b) => a.englishLower.localeCompare(b.englishLower));

  return results;
}

/**
 * Load bundled CSV files and build indexed data
 */
export async function loadNamesData(): Promise<NamesData> {
  try {
    // Require assets directly - Metro will handle them
    const boysAsset = Asset.fromModule(require('../../assets/data/boys.csv'));
    const girlsAsset = Asset.fromModule(require('../../assets/data/girls.csv'));

    // Load the assets
    await Promise.all([
      boysAsset.downloadAsync(),
      girlsAsset.downloadAsync(),
    ]);

    // Fetch CSV text
    const [boysResponse, girlsResponse] = await Promise.all([
      fetch(boysAsset.localUri || boysAsset.uri),
      fetch(girlsAsset.localUri || girlsAsset.uri),
    ]);

    const [boysText, girlsText] = await Promise.all([
      boysResponse.text(),
      girlsResponse.text(),
    ]);

    // Parse and validate
    const boys = parseAndValidate(boysText, 'boy');
    const girls = parseAndValidate(girlsText, 'girl');

    // Build indexes
    const boysByLetter = indexByLetter(boys);
    const girlsByLetter = indexByLetter(girls);

    return {
      boys,
      girls,
      boysByLetter,
      girlsByLetter,
    };
  } catch (error) {
    console.error('Error loading CSV data:', error);
    // Return empty data on error
    return {
      boys: [],
      girls: [],
      boysByLetter: new Map(),
      girlsByLetter: new Map(),
    };
  }
}

