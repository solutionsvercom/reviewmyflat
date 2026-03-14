import { Progress } from './ui/progress';

interface RatingBarProps {
  label: string;
  rating: number;
  maxRating?: number;
}

export function RatingBar({ label, rating, maxRating = 5 }: RatingBarProps) {
  const percentage = (rating / maxRating) * 100;
  
  const getColor = (rating: number) => {
    if (rating >= 4) return 'bg-secondary';
    if (rating >= 3) return 'bg-accent';
    return 'bg-destructive';
  };

  return (
    <div className="space-y-1">
      <div className="flex justify-between items-center">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span className="text-sm font-medium">{rating.toFixed(1)}</span>
      </div>
      <div className="relative h-2 bg-muted rounded-full overflow-hidden">
        <div
          className={`absolute inset-y-0 left-0 ${getColor(rating)} transition-all duration-500 rounded-full`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
