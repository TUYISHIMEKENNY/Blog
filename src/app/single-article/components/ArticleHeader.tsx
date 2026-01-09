'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface ArticleHeaderProps {
  title: string;
  category: string;
  readTime: number;
  publishDate: string;
  author: {
    name: string;
    role: string;
    avatar: string;
    alt: string;
  };
}

export default function ArticleHeader({ title, category, readTime, publishDate, author }: ArticleHeaderProps) {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
    if (typeof window !== 'undefined') {
      const bookmarks = localStorage.getItem('bookmarkedArticles');
      if (bookmarks) {
        let bookmarkedList = JSON.parse(bookmarks);
        setIsBookmarked(bookmarkedList.includes(title));
      }
    }
  }, [title]);

  const handleBookmark = () => {
    if (!isHydrated) return;
    
    const bookmarks = localStorage.getItem('bookmarkedArticles');
    let bookmarkedList = bookmarks ? JSON.parse(bookmarks) : [];
    
    if (isBookmarked) {
      bookmarkedList = bookmarkedList.filter((item: string) => item !== title);
    } else {
      bookmarkedList.push(title);
    }
    
    localStorage.setItem('bookmarkedArticles', JSON.stringify(bookmarkedList));
    setIsBookmarked(!isBookmarked);
  };

  const handlePrint = () => {
    if (isHydrated && typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div className="bg-background border-b border-border">
      <div className="max-w-4xl mx-auto px-4 py-8 lg:py-12">
        {/* Category Badge */}
        <div className="flex items-center gap-2 mb-4">
          <span className="inline-flex items-center px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
            {category}
          </span>
          <span className="text-text-secondary text-sm">{readTime} min read</span>
        </div>

        {/* Title */}
        <h1 className="text-3xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
          {title}
        </h1>

        {/* Meta Info */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          {/* Author Info */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-muted rounded-full overflow-hidden flex-shrink-0">
              <img 
                src={author.avatar} 
                alt={author.alt}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="font-semibold text-foreground">{author.name}</p>
              <p className="text-sm text-text-secondary">{author.role}</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleBookmark}
              className="flex items-center gap-2 px-4 py-2 bg-surface hover:bg-muted text-foreground rounded-lg transition-smooth"
              aria-label={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}
            >
              <Icon 
                name="BookmarkIcon" 
                variant={isBookmarked ? 'solid' : 'outline'}
                size={20}
                className={isBookmarked ? 'text-accent' : ''}
              />
              <span className="text-sm font-medium hidden sm:inline">
                {isBookmarked ? 'Saved' : 'Save'}
              </span>
            </button>

            <button
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 bg-surface hover:bg-muted text-foreground rounded-lg transition-smooth"
              aria-label="Print article"
            >
              <Icon name="PrinterIcon" size={20} />
              <span className="text-sm font-medium hidden sm:inline">Print</span>
            </button>
          </div>
        </div>

        {/* Publish Date */}
        <p className="text-sm text-text-secondary mt-4">
          Published on {publishDate}
        </p>
      </div>
    </div>
  );
}