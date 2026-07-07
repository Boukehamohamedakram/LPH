import { useState, useEffect } from 'react';
import client from '../api/index';

interface ContentItem {
  key: string;
  content_type: 'text' | 'image';
  value: string | null;
}

type PageContentMap = Record<string, ContentItem>;

interface UsePageContentReturn {
  get: (key: string, fallback?: string) => string;
  loading: boolean;
}

export function usePageContent(page: string): UsePageContentReturn {
  const [content, setContent] = useState<PageContentMap>({});
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    client
      .get<PageContentMap>(`api/content/${page}/`)
      .then((res) => { setContent(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [page]);

  const get = (key: string, fallback: string = ''): string =>
    content[key]?.value ?? fallback;

  return { get, loading };
}