import { forwardRef } from 'react';
import MenuItemCard from './MenuItemCard';

const MenuSection = forwardRef(function MenuSection({ category, restaurantId }, ref) {
  return (
    <div ref={ref} className="mb-8">
      <div className="px-4 py-3 bg-gray-50 dark:bg-dark-bg border-y border-gray-100 dark:border-dark-border">
        <h3 className="font-bold text-gray-900 dark:text-white text-lg">
          {category.category}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {category.items.length} items
        </p>
      </div>
      <div>
        {category.items.map((item) => (
          <MenuItemCard key={item.id} item={item} restaurantId={restaurantId} />
        ))}
      </div>
    </div>
  );
});

export default MenuSection;
