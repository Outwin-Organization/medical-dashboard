import { FaStar, FaRegStar } from 'react-icons/fa';

export const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div className="flex justify-start gap-1">
      {[...Array(5)].map((_, index) => (
        <span key={index}>
          {index < rating ? (
            <FaStar className="h-3 w-3 text-yellow-500" />
          ) : (
            <FaRegStar className="h-3 w-3 text-yellow-500" />
          )}
        </span>
      ))}
    </div>
  );
};
