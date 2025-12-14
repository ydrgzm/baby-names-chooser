export type Dataset = 'boy' | 'girl';

export interface NameRow {
  id: string; // dataset:englishLower
  dataset: Dataset;
  english: string;
  arabic: string;
  urdu: string;
  meaning: string;
  englishLower: string;
  arabicNormalized: string;
  urduNormalized: string;
  meaningLower: string;
}

export interface NamesData {
  boys: NameRow[];
  girls: NameRow[];
  boysByLetter: Map<string, NameRow[]>;
  girlsByLetter: Map<string, NameRow[]>;
}

