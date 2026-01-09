'use client';

import { useEffect, useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface ProgressTrackerProps {
  categoryId: string;
  categoryName: string;
  totalArticles: number;
}

const ProgressTracker = ({ categoryId, categoryName, totalArticles }: ProgressTrackerProps) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [readArticles, setReadArticles] = useState(0);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    const storageKey = `category_progress_${categoryId}`;
    const stored = localStorage.getItem(storageKey);
    if (stored) {
      setReadArticles(parseInt(stored, 10));
    }
  }, [isHydrated, categoryId]);

  if (!isHydrated) {
    return (
      <div className="bg-surface border border-border rounded-xl p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-border rounded w-3/4 mb-4" />
          <div className="h-4 bg-border rounded w-full mb-2" />
          <div className="h-2 bg-border rounded w-full" />
        </div>
      </div>
    );
  }

  const progressPercentage = Math.round((readArticles / totalArticles) * 100);

  return (
    <div className="bg-surface border border-border rounded-xl p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
          <Icon name="AcademicCapIcon" size={20} className="text-primary" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-foreground">Your Learning Progress</h3>
          <p className="text-sm text-text-secondary">Track your journey in {categoryName}</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-text-secondary">Articles Read</span>
          <span className="font-semibold text-foreground">
            {readArticles} / {totalArticles}
          </span>
        </div>

        <div className="relative w-full h-3 bg-muted rounded-full overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-success transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-primary">{progressPercentage}%</span>
          {progressPercentage === 100 && (
            <div className="flex items-center gap-2 text-success">
              <Icon name="CheckBadgeIcon" size={20} variant="solid" />
              <span className="text-sm font-medium">Completed!</span>
            </div>
          )}
        </div>

        {progressPercentage < 100 && (
          <p className="text-xs text-text-secondary">
            Keep reading to complete this category and unlock your achievement badge!
          </p>
        )}
      </div>
    </div>
  );
};

export default ProgressTracker;