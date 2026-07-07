import React, { useState } from "react";
import { useArticleComments } from "../../hooks/useArticle.ts";
import { timeAgo } from "../../utils/utils.ts";

interface CommentSectionProps {
  articleSlug: string;
}

export default function CommentSection({ articleSlug }: CommentSectionProps) {
  const { comments, count, loading, submitting, error, success, submitComment } =
    useArticleComments(articleSlug);

  const [name, setName] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !content.trim()) return;
    await submitComment(name, content);
    // error est null seulement si ça a réussi
    if (!error) {
      setName("");
      setContent("");
    }
  };

  return (
    <section className="mt-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-900">Commentaires</h2>
        {!loading && (
          <span className="text-sm text-[#0da781] font-medium">
            {count} commentaire{count !== 1 ? "s" : ""}
          </span>
        )}
      </div>

      {/* Comment form */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm mb-4">
        <h3 className="text-base font-semibold text-gray-800 mb-4">
          Laisser un commentaire
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="comment-name"
              className="block text-sm text-gray-600 mb-1"
            >
              Votre nom
            </label>
            <input
              id="comment-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nom complet"
              required
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
            />
          </div>
          <div>
            <label
              htmlFor="comment-content"
              className="block text-sm text-gray-600 mb-1"
            >
              Votre commentaire
            </label>
            <textarea
              id="comment-content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={4}
              required
              placeholder="Partagez votre avis ou posez vos questions…"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition resize-none"
            />
          </div>

          {error && (
            <p className="text-sm text-red-500 bg-red-50 rounded-lg px-3 py-2">
              {error}
            </p>
          )}
          {success && (
            <p className="text-sm text-[#0da781] bg-emerald-50 rounded-lg px-3 py-2">
              Commentaire publié avec succès !
            </p>
          )}

          <button
            type="submit"
            disabled={submitting || !name.trim() || !content.trim()}
            className="bg-[#0da781] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors duration-150 flex items-center gap-2"
          >
            {submitting && (
              <svg
                className="w-4 h-4 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
              </svg>
            )}
            {submitting ? "Publication…" : "Publier le commentaire"}
          </button>
        </form>
      </div>

      {/* Comments list */}
      {loading ? (
        <div className="space-y-3">
          {[1, 2].map((i) => (
            <div key={i} className="bg-white border border-gray-100 rounded-2xl p-5 animate-pulse">
              <div className="flex justify-between mb-2">
                <div className="h-4 w-24 bg-gray-100 rounded" />
                <div className="h-4 w-20 bg-gray-100 rounded" />
              </div>
              <div className="h-4 w-3/4 bg-gray-100 rounded" />
            </div>
          ))}
        </div>
      ) : comments.length === 0 ? (
        <p className="text-sm text-gray-400 text-center py-6">
          Soyez le premier à laisser un commentaire.
        </p>
      ) : (
        <div className="space-y-3">
          {comments.map((c) => (
            <div
              key={c.id}
              className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <span className="text-sm font-semibold text-gray-900">
                  {c.author_name}
                </span>
                <span className="text-xs text-[#0da781] shrink-0">
                  {timeAgo(c.created_at)}
                </span>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed">
                {c.content}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
