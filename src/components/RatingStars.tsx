import { Star } from 'lucide-react';

interface RatingStarsProps {
  rating: number;
  max?: number;
  size?: number;
}

export default function RatingStars({ rating, max = 5, size = 15 }: RatingStarsProps) {
  const rounded = Math.round(rating * 2) / 2;

  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: max }).map((_, i) => {
        const val = i + 1;
        const filled = val <= rounded;
        const half = !filled && val - 0.5 <= rounded;

        return (
          <div key={i} className="relative">
            <Star
              size={size}
              className={filled ? 'fill-amber-400 text-amber-400' : 'fill-slate-100 text-slate-300'}
              strokeWidth={1.5}
            />
            {half && (
              <div className="absolute inset-0 overflow-hidden w-[50%]">
                <Star size={size} className="fill-amber-400 text-amber-400" strokeWidth={1.5} />
              </div>
            )}
          </div>
        );
      })}
      <span className="ml-1 text-xs font-semibold text-slate-600">({rating.toFixed(1)})</span>
    </div>
  );
}
