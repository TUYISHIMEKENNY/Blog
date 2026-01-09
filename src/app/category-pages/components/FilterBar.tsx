'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FilterBarProps {
  onFilterChange: (filters: FilterState) => void;
}

export interface FilterState {
  difficulty: string;
  readingTime: string;
  region: string;
  sortBy: string;
}

const FilterBar = ({ onFilterChange }: FilterBarProps) => {
  const [filters, setFilters] = useState<FilterState>({
    difficulty: 'all',
    readingTime: 'all',
    region: 'all',
    sortBy: 'latest'
  });

  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const difficulties = [
    { value: 'all', label: 'All Levels' },
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' }
  ];

  const readingTimes = [
    { value: 'all', label: 'Any Length' },
    { value: 'quick', label: 'Quick Read (< 5 min)' },
    { value: 'medium', label: 'Medium (5-10 min)' },
    { value: 'long', label: 'In-Depth (> 10 min)' }
  ];

  const regions = [
    { value: 'all', label: 'All Regions' },
    { value: 'west', label: 'West Africa' },
    { value: 'east', label: 'East Africa' },
    { value: 'south', label: 'Southern Africa' },
    { value: 'north', label: 'North Africa' }
  ];

  const sortOptions = [
    { value: 'latest', label: 'Latest First' },
    { value: 'popular', label: 'Most Popular' },
    { value: 'trending', label: 'Trending Now' }
  ];

  return (
    <div className="bg-surface border border-border rounded-xl p-4 mb-8">
      {/* Mobile Filter Toggle */}
      <button
        onClick={() => setIsFilterOpen(!isFilterOpen)}
        className="lg:hidden w-full flex items-center justify-between py-2 text-foreground font-medium"
      >
        <span className="flex items-center gap-2">
          <Icon name="AdjustmentsHorizontalIcon" size={20} />
          Filters & Sort
        </span>
        <Icon 
          name="ChevronDownIcon" 
          size={20} 
          className={`transition-transform ${isFilterOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Filter Options */}
      <div className={`${isFilterOpen ? 'block' : 'hidden'} lg:block mt-4 lg:mt-0`}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Difficulty Filter */}
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Difficulty Level
            </label>
            <select
              value={filters.difficulty}
              onChange={(e) => handleFilterChange('difficulty', e.target.value)}
              className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {difficulties.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Reading Time Filter */}
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Reading Time
            </label>
            <select
              value={filters.readingTime}
              onChange={(e) => handleFilterChange('readingTime', e.target.value)}
              className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {readingTimes.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Region Filter */}
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Geographic Focus
            </label>
            <select
              value={filters.region}
              onChange={(e) => handleFilterChange('region', e.target.value)}
              className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {regions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Sort By */}
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Sort By
            </label>
            <select
              value={filters.sortBy}
              onChange={(e) => handleFilterChange('sortBy', e.target.value)}
              className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;