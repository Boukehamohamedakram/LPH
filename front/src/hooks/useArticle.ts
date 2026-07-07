// hooks/useArticle.ts
import { useState, useEffect, useCallback } from "react";
import client from "../api/index";
import type WPPost from "../types/article";
import type {
  RatingSummary,
  Comment,
  CommentListResponse,
  WPTerm,
} from "../types/article";

// ─── Utils ───────────────────────────────────────────────────────────────────

function getCsrfToken(): string {
  return (
    document.cookie
      .split("; ")
      .find((row) => row.startsWith("csrftoken="))
      ?.split("=")[1] ?? ""
  );
}

// ─── Article unique ───────────────────────────────────────────────────────────

export function useArticle(slug?: string) {
  const [article, setArticle] = useState<WPPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) {
      setArticle(null);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    setLoading(true);
    setError(null);

    client
      .get<WPPost>(`api/articles/${slug}/`, { signal: controller.signal })
      .then((res) => setArticle(res.data))
      .catch((err) => {
        if (err.name !== "AbortError" && err.code !== "ERR_CANCELED") {
          setError("Article introuvable");
          setArticle(null);
        }
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [slug]);

  return { article, loading, error };
}

// ─── Rating ───────────────────────────────────────────────────────────────────

export function useArticleRating(slug: string) {
  const [rating, setRating] = useState<RatingSummary>({
    average: 0,
    count: 0,
    user_score: null,
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);

    client
      .get<RatingSummary>(`api/articles/${slug}/notation/`, { signal: controller.signal })
      .then((res) => setRating(res.data))
      .catch(() => {})
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [slug]);

  const submitRating = useCallback(
    async (score: number) => {
      setSubmitting(true);
      try {
        const res = await client.post<RatingSummary>(
          `api/articles/${slug}/notation/`,
          { score },
          {
            headers: { "X-CSRFToken": getCsrfToken() },
            withCredentials: true,
          }
        );
        setRating(res.data);
      } catch {
        // silencieux (optionnel : toast)
      } finally {
        setSubmitting(false);
      }
    },
    [slug]
  );

  return { rating, loading, submitting, submitRating };
}

// ─── Commentaires ─────────────────────────────────────────────────────────────

export function useArticleComments(slug: string) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError(null);

    client
      .get<CommentListResponse>(`api/articles/${slug}/commentaires/`, {
        signal: controller.signal,
      })
      .then((res) => {
        setComments(res.data.results);
        setCount(res.data.count);
      })
      .catch((err) => {
        if (err.name !== "AbortError" && err.code !== "ERR_CANCELED") {
          setError("Erreur chargement commentaires");
        }
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [slug]);

  const submitComment = useCallback(
    async (author_name: string, content: string) => {
      setSubmitting(true);
      setError(null);
      setSuccess(false);
      try {
        const res = await client.post<Comment>(
          `api/articles/${slug}/commentaires/`,
          { author_name, content },
          {
            headers: { "X-CSRFToken": getCsrfToken() },
            withCredentials: true,
          }
        );
        setComments((prev) => [res.data, ...prev]);
        setCount((prev) => prev + 1);
        setSuccess(true);
      } catch {
        setError("Erreur lors de l'envoi");
      } finally {
        setSubmitting(false);
      }
    },
    [slug]
  );

  return { comments, count, loading, submitting, error, success, submitComment };
}

// ─── Articles suggérés ────────────────────────────────────────────────────────

export function useSuggestedArticles(
  currentArticleId?: number,
  categories?: WPTerm[]
) {
  const [articles, setArticles] = useState<WPPost[]>([]);
  const [loading, setLoading] = useState(true);

  const categoriesKey = categories?.map((cat) => cat.id).join(",") ?? "";

  useEffect(() => {
    if (!categoriesKey) {
      setArticles([]);
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    const params: Record<string, string> = {
      categories: categoriesKey,
      per_page: "2",
    };
    if (currentArticleId != null) params.exclude = String(currentArticleId);

    setLoading(true);

    client
      .get<WPPost[]>("api/articles/", { params, signal: controller.signal })
      .then((res) => setArticles(res.data))
      .catch((err) => {
        if (err.name !== "AbortError" && err.code !== "ERR_CANCELED") {
          console.error(err);
        }
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [currentArticleId, categoriesKey]);

  return { articles, loading };
}