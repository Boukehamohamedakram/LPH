import { useState } from "react";
interface StarRatingProps {
  average: number;
  count: number;
  userScore: number | null;
  loading: boolean;
  submitting: boolean;
  onRate: (score: number) => void;
}

export default function StarRating({
  average,
  count,
  userScore,
  loading,
  submitting,
  onRate,
}: StarRatingProps) {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="flex flex-col items-end gap-1">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => {
          const filled =
            hovered != null
              ? star <= hovered
              : userScore != null
              ? star <= userScore
              : star <= Math.round(average);

          const halfFilled =
            hovered == null &&
            userScore == null &&
            star === Math.ceil(average) &&
            average % 1 >= 0.3 &&
            average % 1 < 0.8;

          return (
            <button
              key={star}
              type="button"
              disabled={loading || submitting}
              onClick={() => onRate(star)}
              onMouseEnter={() => setHovered(star)}
              onMouseLeave={() => setHovered(null)}
              className="relative cursor-pointer w-7 h-7 transition-transform duration-100 hover:scale-110 disabled:cursor-default focus:outline-none"
              aria-label={`${star} étoile${star > 1 ? "s" : ""}`}
            >
              {/* Background star (empty) */}
              <svg
                viewBox="0 0 24 24"
                className="absolute inset-0 w-full h-full text-gray-200"
                fill="currentColor"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              {/* Filled star */}
              {(filled || halfFilled) && (
                <svg
                  viewBox="0 0 24 24"
                  className="absolute inset-0 w-full h-full text-[#0DA781]"
                  fill="currentColor"
                  style={
                    halfFilled
                      ? { clipPath: "inset(0 50% 0 0)" }
                      : undefined
                  }
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              )}
            </button>
          );
        })}
      </div>

      {!loading && (
        <p className="text-sm text-[#0DA781] font-medium">
          {average > 0
            ? `${average.toFixed(1)}/5 (${count} vote${count > 1 ? "s" : ""})`
            : "Aucun vote"}
        </p>
      )}

      {submitting && (
        <p className="text-xs text-gray-400 animate-pulse">Enregistrement…</p>
      )}
    </div>
  );
}