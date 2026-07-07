import { useArticle } from "../../hooks/useArticle";
import ArticleContent from "../ui/ArticleContent";
import ArticleFooter from "../ui/ArticleFooter";
import type { WPTerm } from "../../types/article";

type Props = { slug?: string };

export default function Article({ slug }: Props) {
  const { article, loading, error } = useArticle(slug);

  if (loading) {
    return (
      <div className="max-w-2xl mt-20 mx-auto px-4 py-8 md:py-16 text-center text-gray-400 text-sm animate-pulse">
        Chargement de l'article…
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="max-w-2xl mt-20 mx-auto px-4 py-8 md:py-16 text-center text-red-400 text-sm">
        {error ?? "Article introuvable."}
      </div>
    );
  }

  const categoryTerms: WPTerm[] =
    article._embedded?.["wp:term"]?.[0]?.filter(
      (t) => t.taxonomy === "category"
    ) ?? [];

  return (
    <div className="mt-16 px-10">
      <ArticleContent article={article} />
      <ArticleFooter
        articleSlug={article.slug}
        articleTitle={article.title.rendered}
        categories={categoryTerms}
        currentArticleId={article.id}
      />
    </div>
  );
}