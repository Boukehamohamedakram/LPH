import { useState, useEffect } from "react";
import client from "../api/index";
import type WPPost from "../types/article";

export interface WPCategory {
  id: number;
  name: string;
  slug: string;
  article_count: number;
}

// ─── Liste d'articles ─────────────────────────────────────────────────────────

export function usePosts(categorySlug?: string | null, search?: string) {
  const [posts, setPosts] = useState<WPPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    const params: Record<string, string> = {};
    if (categorySlug) params.category = categorySlug;
    if (search?.trim()) params.search = search.trim();

    client
      .get<WPPost[]>("api/articles/", { params })
      .then((res) => setPosts(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [categorySlug, search]);

  return { posts, loading, error };
}

// ─── Catégories ───────────────────────────────────────────────────────────────

export function useCategories() {
  const [categories, setCategories] = useState<WPCategory[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);

    client
      .get<WPCategory[]>("api/articles/categories/")
      .then((res) => {
        setCategories(res.data);
        setTotalCount(res.data.reduce((sum, c) => sum + c.article_count, 0));
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return { categories, totalCount, loading, error };
}