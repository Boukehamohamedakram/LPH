import { useState, useEffect } from 'react';
import client from '../api/index';

export interface BlogContent {
  title:    string;
  subtitle: string;
}

export function useBlogContent() {
  const [content, setContent] = useState<BlogContent | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    client
      .get<BlogContent>('api/content/blog/')
      .then((res) => { setContent(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return { content, loading };
}