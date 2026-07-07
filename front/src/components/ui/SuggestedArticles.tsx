import { useSuggestedArticles } from "../../hooks/useArticle";
import type { WPTerm } from "../../types/article";
import ArticleCard from "./ArticleCard";
import { stripHtml, formatDate, readingTime } from "../../utils/utils";

interface SuggestedArticlesProps {
  currentArticleId?: number;
  categories?: WPTerm[];
}

export default function SuggestedArticles({ currentArticleId, categories }: SuggestedArticlesProps) {
const { articles, loading } = useSuggestedArticles(currentArticleId, categories);

  return (
    <section className="mt-10">
      <h2 className="text-2xl font-bold text-gray-900 mb-5">Articles suggérés</h2>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[1, 2].map((i) => (
            <div key={i} className="bg-white border border-gray-100 rounded-2xl p-5 animate-pulse space-y-3">
              <div className="aspect-video rounded-xl bg-gray-100" />
              <div className="h-3 w-1/2 bg-gray-100 rounded" />
              <div className="h-4 w-3/4 bg-gray-100 rounded" />
              <div className="h-3 w-full bg-gray-100 rounded" />
            </div>
          ))}
        </div>
      ) : articles.length === 0 ? (
        <p className="text-sm text-gray-400">Aucun article suggéré pour le moment.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {articles.map((article) => (
            <ArticleCard                   
                  key={article.id}
                  description={stripHtml(article.excerpt.rendered)}
                  date={formatDate(article.date)}
                  time={`${readingTime(article.content?.rendered ?? "")} minutes`}
                  title={stripHtml(article.title.rendered)}
                  link={`${article.slug}`} />
          ))}
        </div>
      )}
    </section>
  );
}