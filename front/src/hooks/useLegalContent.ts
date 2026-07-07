import { useState, useEffect } from 'react';
import client from '../api/index';

export interface LegalSection {
  subtitle: string;
  content:  string;
}

export interface LegalContent {
  title:    string;
  sections: LegalSection[];
}

export function useLegalContent() {
  const [content, setContent] = useState<LegalContent | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    client
      .get<LegalContent>('api/content/legal/')
      .then((res) => { setContent(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return { content, loading };
}