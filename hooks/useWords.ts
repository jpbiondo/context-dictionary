import { WordInfo, WordSearchResult } from '@/types';
import { useCallback, useState } from 'react';

const RAE_API = 'https://rae-api.com/api';

export default function useWords() {
  const [words, setWords] = useState<WordInfo[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWords = useCallback(async (word: string) => {
    setError(null);
    setLoading(true);
    try {
      const response = await fetch(`${RAE_API}/search?q=${word}&eng=linear`);

      if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

      const data = (await response.json()) as WordSearchResult[];

      const words = data.map((word) => {
        const name = word.doc.id;
        const meaning = word.doc.raw;
        return { word: name, meaning: meaning } as WordInfo;
      });

      setWords(words);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);
  return { words, loading, error, fetchWords };
}
