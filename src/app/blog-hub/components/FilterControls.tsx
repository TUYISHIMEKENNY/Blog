'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FilterOption {
  id: string;
  label: string;
}

interface FilterControlsProps {
  readingTimeFilter: string;
  difficultyFilter: string;
  sortBy: string;
  onReadingTimeChange: (value: string) => void;
  onDifficultyChange: (value: string) => void;
  onSortChange: (value: string) => void;
}

const FilterControls = ({
  readingTimeFilter,
  difficultyFilter,
  sortBy,
  onReadingTimeChange,
  onDifficultyChange,
  onSortChange,
}: FilterControlsProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const readingTimeOptions: FilterOption[] = [
    { id: 'all', label: 'All Lengths' },
    { id: 'quick', label: 'Quick Read (< 5 min)' },
    { id: 'medium', label: 'Medium (5-10 min)' },
    { id: 'long', label: 'In-Depth (> 10 min)' },
  ];

  const difficultyOptions: FilterOption[] = [
    { id: 'all', label: 'All Levels' },
    { id: 'beginner', label: 'Beginner' },
    { id: 'intermediate', label: 'Intermediate' },
    { id: 'advanced', label: 'Advanced' },
  ];

  const sortOptions: FilterOption[] = [
    { id: 'latest', label: 'Latest First' },
    { id: 'popular', label: 'Most Popular' },
    { id: 'trending', label: 'Trending' },
  ];

  if (!isHydrated) {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <button className="flex items-center gap-2 px-4 py-2 bg-surface border border-border rounded-lg text-text-secondary" disabled>
          <Icon name="AdjustmentsHorizontalIcon" size={20} />
          <span className="font-medium">Filters</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 px-4 py-2 bg-surface border border-border rounded-lg text-text-secondary hover:bg-muted transition-smooth"
        >
          <Icon name="AdjustmentsHorizontalIcon" size={20} />
          <span className="font-medium">Filters</span>
          <Icon 
            name="ChevronDownIcon" 
            size={16} 
            className={`transition-transform ${showFilters ? 'rotate-180' : ''}`}
          />
        </button>

        <div className="flex items-center gap-2 px-4 py-2 bg-surface border border-border rounded-lg">
          <Icon name="ArrowsUpDownIcon" size={20} className="text-text-secondary" />
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="bg-transparent text-foreground font-medium focus:outline-none cursor-pointer"
          >
            {sortOptions.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {showFilters && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-surface border border-border rounded-lg">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Reading Time
            </label>
            <select
              value={readingTimeFilter}
              onChange={(e) => onReadingTimeChange(e.target.value)}
              className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {readingTimeOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Difficulty Level
            </label>
            <select
              value={difficultyFilter}
              onChange={(e) => onDifficultyChange(e.target.value)}
              className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {difficultyOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterControls;