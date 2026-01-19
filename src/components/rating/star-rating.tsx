'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

type StarRatingProps = {
  initialRating?: number;
  readOnly?: boolean;
  onRating?: (rating: number) => void;
};

export function StarRating({ initialRating = 0, readOnly = false, onRating }: StarRatingProps) {
  const [hoverRating, setHoverRating] = useState(0);
  const [currentRating, setCurrentRating] = useState(initialRating);

  const handleRating = (rate: number) => {
    if (readOnly) return;
    setCurrentRating(rate);
    if (onRating) {
      onRating(rate);
    }
  };

  const displayRating = hoverRating > 0 ? hoverRating : currentRating;

  return (
    <div className="flex items-center">
      <div
        className="flex"
        onMouseLeave={() => !readOnly && setHoverRating(0)}
      >
        {[...Array(5)].map((_, index) => {
          const starValue = index + 1;
          const isFilled = starValue <= displayRating;
          const isPartial = starValue - 1 < displayRating && starValue > displayRating;
          const partialFill = Math.round((displayRating - (starValue - 1)) * 100);

          return (
            <div
              key={starValue}
              className={cn("relative cursor-pointer", readOnly && "cursor-default")}
              onMouseEnter={() => !readOnly && setHoverRating(starValue)}
              onClick={() => handleRating(starValue)}
            >
              <Star
                className={cn(
                  'h-5 w-5 text-gray-300',
                  !readOnly && 'transition-colors hover:text-yellow-400',
                )}
                
              />
               <div
                  className="absolute top-0 left-0 h-full overflow-hidden"
                  style={{ width: isFilled ? '100%' : isPartial ? `${partialFill}%` : '0%' }}
                >
                  <Star
                    className={cn(
                      "h-5 w-5",
                      displayRating > 0 ? "text-yellow-400" : "text-gray-300"
                    )}
                    fill="currentColor"
                  />
                </div>
            </div>
          );
        })}
      </div>
      {readOnly && initialRating > 0 && (
        <span className="ml-2 text-sm text-muted-foreground tabular-nums">
          ({initialRating.toFixed(1)})
        </span>
      )}
    </div>
  );
}
