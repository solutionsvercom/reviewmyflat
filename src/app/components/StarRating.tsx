import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  maxRating?: number;
  size?: 'sm' | 'md' | 'lg';
  showNumber?: boolean;
  interactive?: boolean;
  onRatingChange?: (rating: number) => void;
}

export function StarRating({ 
  rating, 
  maxRating = 5, 
  size = 'md', 
  showNumber = true,
  interactive = false,
  onRatingChange
}: StarRatingProps) {
  const sizeClasses = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };

  const handleClick = (index: number) => {
    if (interactive && onRatingChange) {
      onRatingChange(index + 1);
    }
  };

  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: maxRating }).map((_, index) => {
        const filled = index < Math.floor(rating);
        const partial = index < rating && index >= Math.floor(rating);
        
        return (
          <div 
            key={index} 
            className="relative"
            onClick={() => handleClick(index)}
            style={{ cursor: interactive ? 'pointer' : 'default' }}
          >
            {/* Background star */}
            <Star className={`${sizeClasses[size]} text-muted-foreground`} />
            
            {/* Filled star */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: partial ? `${(rating % 1) * 100}%` : filled ? '100%' : '0%' }}
            >
              <Star className={`${sizeClasses[size]} fill-accent text-accent`} />
            </div>
          </div>
        );
      })}
      {showNumber && (
        <span className="ml-1 text-sm font-medium">{rating.toFixed(1)}</span>
      )}
    </div>
  );
}
