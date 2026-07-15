import { clsx } from "clsx";

interface StarRatingProps {
  value: number;
  onChange?: (value: number) => void;
  size?: number;
  readOnly?: boolean;
}

const STAR_PATH = "M12 3.2l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 3 1-6.1-4.4-4.3 6.1-.9L12 3.2Z";

export function StarRating({ value, onChange, size = 20, readOnly = false }: StarRatingProps) {
  return (
    <div
      className="inline-flex items-center gap-0.5"
      role={readOnly ? undefined : "radiogroup"}
      aria-label="Calificación"
    >
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= value;
        return (
          <button
            key={star}
            type="button"
            disabled={readOnly}
            onClick={() => onChange?.(star)}
            aria-label={`${star} estrella${star > 1 ? "s" : ""}`}
            aria-pressed={filled}
            className={clsx(!readOnly && "active:scale-90 transition-transform")}
          >
            <svg
              width={size}
              height={size}
              viewBox="0 0 24 24"
              fill={filled ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth={1.6}
              strokeLinejoin="round"
              className={filled ? "text-primary" : "text-muted"}
            >
              <path d={STAR_PATH} />
            </svg>
          </button>
        );
      })}
    </div>
  );
}
