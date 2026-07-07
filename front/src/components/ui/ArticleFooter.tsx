import {
  useArticleRating,
} from "../../hooks/useArticle";
import StarRating from "./StarRating";
import ShareButtons from "./ShareButtons"
import CommentSection from "./CommentSections";
import SuggestedArticles from "./SuggestedArticles";
import type { ArticleFooterProps } from "../../types/article";

export default function ArticleFooter({
  articleSlug,
  articleTitle,
  categories,
  currentArticleId,
}: ArticleFooterProps) {
  const { rating, loading, submitting, submitRating } =
    useArticleRating(articleSlug);

  return (
    <footer className="max-w-2xl mx-auto py-8 font-sans">
      {/* ── Share + Rating row ── */}
      <div className="flex items-start justify-between gap-6 flex-wrap">
        <div>
          <p className="text-xs font-medium text-[#36394E] mb-2 ">
            Partager l'article
          </p>
          <ShareButtons url={window.location.href} title={articleTitle} />
        </div>

        <StarRating
          average={rating.average}
          count={rating.count}
          userScore={rating.user_score}
          loading={loading}
          submitting={submitting}
          onRate={submitRating}
        />
      </div>

      {/* ── Comments ── */}
      <CommentSection articleSlug={articleSlug} />

      <SuggestedArticles
        currentArticleId={currentArticleId}
        categories={categories}
      />
    </footer>
  );
}