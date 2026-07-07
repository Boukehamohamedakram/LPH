import client from "../api/index"
import type WPPost from "../types/article";

export const getArticles = async (params?: {
  category?: string;
  search?: string;
  per_page?: number;
}): Promise<WPPost[]> => {
  const res = await client.get("api/articles/", { params });
  return res.data;
};

export const getArticleBySlug = async (
  slug: string
): Promise<WPPost | null> => {
  try {
    const res = await client.get(`api/articles/${slug}/`);
    return res.data;
  } catch (err: unknown) {
    const axiosError = err as { response?: { status?: number } };
    if (axiosError.response?.status === 404) return null;
    throw err;
  }
};