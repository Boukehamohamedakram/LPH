import { Link } from "react-router-dom";
import Calendar from "../../assets/icons/calendar.svg";
import Clock from "../../assets/icons/clock.svg";
import type WPPost from "../../types/article";
import { readingTime } from "../../utils/utils";

const EXCLUDED_SLUGS = new Set(["uncategorized", "non-classe", "non-classé"]);
const EXCLUDED_NAMES = new Set(["Non classé", "Uncategorized"]);

function getCategory(post: WPPost): string | null {
  const termGroups = post._embedded?.["wp:term"] ?? [];
  for (const group of termGroups) {
    for (const term of group) {
      if (
        term?.taxonomy === "category" &&
        !EXCLUDED_SLUGS.has(term.slug) &&
        !EXCLUDED_NAMES.has(term.name)
      ) {
        return term.name;
      }
    }
  }
  return null;
}

export default function ArticleCardBlog({ post }: { post: WPPost }) {
  const image = post._embedded?.["wp:featuredmedia"]?.[0]?.source_url;
  const category = getCategory(post);
  const minutes = readingTime(post.content?.rendered ?? "");

  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group block bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-[#0B8964]/20 hover:shadow-[0_8px_30px_rgba(11,137,100,0.08)] transition-all duration-300"
    >
      <div className="flex flex-col sm:flex-row">

        {/* Image */}
        <div className="relative sm:w-[220px] sm:flex-shrink-0 overflow-hidden">
          {image ? (
            <>
              <img
                src={image}
                alt={
                  post._embedded?.["wp:featuredmedia"]?.[0]?.alt_text ||
                  post.title.rendered.replace(/<[^>]+>/g, "")
                }
                className="w-full h-48 sm:h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {/* Gradient overlay subtle */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent sm:bg-gradient-to-r pointer-events-none" />
            </>
          ) : (
            <div className="w-full h-48 sm:h-full bg-gray-200 flex items-center justify-center">
              
            </div>
          )}

          {/* Category badge — flottant sur l'image */}
          {category && (
            <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-[#0B8964] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
              {category}
            </span>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-col justify-between gap-3 p-5 flex-1 min-w-0">
          {/* Title */}
          <h2
            className="text-[#1a1f2e] font-bold text-lg leading-snug group-hover:text-[#0B8964] transition-colors duration-200 line-clamp-2"
            dangerouslySetInnerHTML={{ __html: post.title.rendered }}
          />
          {/* Meta */}
          <div className="flex items-center gap-3 text-[#9CA3AF] text-xs">
            <span className="flex items-center gap-1.5">
              <img src={Calendar} alt="" className="w-3.5 h-3.5 opacity-60" />
              {new Date(post.date).toLocaleDateString("fr-FR", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
            <span className="w-1 h-1 rounded-full bg-gray-300" />
            <span className="flex items-center gap-1.5">
              <img src={Clock} alt="" className="w-3.5 h-3.5 opacity-60" />
              {minutes} min
            </span>
          </div>

          {/* Excerpt */}
          <div
            className="text-sm text-[#6B7280] leading-relaxed line-clamp-2"
            dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
          />

          {/* CTA */}
          <div className="flex items-center gap-1.5 text-[#0B8964] font-semibold text-sm mt-1">
            <span>Lire l'article</span>
            <svg
              className="w-4 h-4 translate-x-0 group-hover:translate-x-1 transition-transform duration-200"
              fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>

        </div>
      </div>
    </Link>
  );
}