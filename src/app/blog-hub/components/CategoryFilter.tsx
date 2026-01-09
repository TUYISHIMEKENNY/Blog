'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
}

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory: string;
  onCategoryChange: (categoryId: string) => void;
}

const CategoryFilter = ({ categories, selectedCategory, onCategoryChange }: CategoryFilterProps) => {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <div className="flex flex-wrap gap-2">
        <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium">
          All Articles
        </button>
        {categories.slice(0, 5).map((category) => (
          <button
            key={category.id}
            className="px-4 py-2 bg-surface text-text-secondary rounded-lg font-medium border border-border"
            disabled
          >
            {category.name}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onCategoryChange('all')}
        className={`px-4 py-2 rounded-lg font-medium transition-smooth ${
          selectedCategory === 'all' ?'bg-primary text-primary-foreground shadow-brand' :'bg-surface text-text-secondary hover:bg-muted border border-border'
        }`}
      >
        All Articles
      </button>
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onCategoryChange(category.id)}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-smooth ${
            selectedCategory === category.id
              ? 'bg-primary text-primary-foreground shadow-brand'
              : 'bg-surface text-text-secondary hover:bg-muted border border-border'
          }`}
        >
          <Icon name={category.icon as any} size={16} />
          <span>{category.name}</span>
          <span className="text-xs opacity-75">({category.count})</span>
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;