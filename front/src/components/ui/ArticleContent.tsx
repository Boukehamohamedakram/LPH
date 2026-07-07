import type WPPost from "../../types/article";
import Calendar from "../../assets/icons/calendar.svg";
import Clock from "../../assets/icons/clock.svg";
import { readingTime, formatDate } from "../../utils/utils";

type Props = {
  article: WPPost;
};

export default function ArticleContent({ article }: Props) {
  return (
    <article className="max-w-2xl mx-auto py-10 font-sans">

      {article.inline_css && (
        <style dangerouslySetInnerHTML={{ __html: article.inline_css }} />
      )}

      <h1
        className="text-3xl font-bold text-gray-900 mb-4 leading-tight"
        dangerouslySetInnerHTML={{ __html: article.title.rendered }}
      />

     <div className="mb-4 text-[#36394E]">
        <div className="flex items-center gap-4 text-xs opacity-70">
          {article.date && (
            <span className="flex items-center gap-1">
              <img src={Calendar} alt="Calendar" className="w-4 h-4" />
              {formatDate(article.date)}
            </span>
          )}
          {article.date && readingTime(article.content.rendered) && <span className="flex items-center">|</span>}
          <span className="flex items-center gap-1">
            <img src={Clock} alt="Reading Time" className="w-4 h-4" />
            {readingTime(article.content.rendered)} min de lecture
          </span>
        </div>
      </div>

      <div
        className="prose prose-emerald max-w-none"
        dangerouslySetInnerHTML={{ __html: article.content.rendered }}
      />
    </article>
  );
}