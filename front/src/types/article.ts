export interface WPTerm {
  id: number;
  name: string;
  slug: string;
  taxonomy: "category" | "post_tag" | string;
  link: string;
}

export interface WPFeaturedMedia {
  id: number;
  source_url: string;
  alt_text: string;
}

export default interface WPPost {
  id: number;
  slug: string;
  date: string;
  link: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  categories: number[];
  tags: number[];
  acf?: Record<string, unknown>;
  _embedded?: {
    "wp:featuredmedia"?: WPFeaturedMedia[];
    // tableau de groupes : [0] = categories, [1] = tags, etc.
    "wp:term"?: WPTerm[][];
  };
  inline_css?: string;
}

export interface RatingSummary {
  average: number;
  count: number;
  user_score: number | null;
}

export interface Comment {
  id: number;
  author_name: string;
  content: string; // HTML rendu par WordPress
  created_at: string; // ISO 8601
  is_approved?: boolean;
}

export interface CommentListResponse {
  count: number;
  results: Comment[];
}

export interface ArticleFooterProps {
  articleSlug: string;
  articleTitle: string;
  categories?: WPTerm[];
  currentArticleId: number;
}