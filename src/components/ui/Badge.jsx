export function VegBadge({ isVeg }) {
  return (
    <span
      className={`inline-flex items-center justify-center w-5 h-5 rounded border-2 flex-shrink-0 ${
        isVeg
          ? 'border-green-500 text-green-500'
          : 'border-red-500 text-red-500'
      }`}
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
    >
      <span
        className={`w-2 h-2 rounded-full ${isVeg ? 'bg-green-500' : 'bg-red-500'}`}
      />
    </span>
  );
}

export function RatingBadge({ rating }) {
  const color =
    rating >= 4.5
      ? 'bg-green-500'
      : rating >= 4.0
      ? 'bg-green-400'
      : rating >= 3.5
      ? 'bg-yellow-400'
      : 'bg-orange-400';

  return (
    <span className={`badge ${color} text-white gap-1`}>
      <span>★</span>
      <span>{rating.toFixed(1)}</span>
    </span>
  );
}

export function TagBadge({ label }) {
  return (
    <span className="badge bg-orange-100 dark:bg-orange-900/30 text-primary dark:text-orange-300">
      {label}
    </span>
  );
}

export function StatusBadge({ status }) {
  const colors = {
    Delivered: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
    'Out for Delivery': 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
    Preparing: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
    Cancelled: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400',
  };

  return (
    <span className={`badge ${colors[status] || 'bg-gray-100 text-gray-600'}`}>
      {status}
    </span>
  );
}
