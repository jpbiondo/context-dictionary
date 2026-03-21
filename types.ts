export interface WordInfo {
  word: string;
  meaning: string;
}

export interface WordSearchResult {
  doc: Doc;
  hits: number;
}

export interface Doc {
  id: string;
  raw: string;
}
