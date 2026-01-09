'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface Article {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  alt: string;
  category: string;
  author: string;
  authorImage: string;
  authorAlt: string;
  readTime: number;
  publishDate: string;
  views: number;
  difficulty: string;
  isBookmarked: boolean;
  isTrending: boolean;
}

interface ArticleCardProps {
  article: Article;
  onBookmark: (articleId: string) => void;
}

const ArticleCard = ({ article, onBookmark }: ArticleCardProps) => {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-success/10 text-success';
      case 'intermediate':
        return 'bg-accent/10 text-accent';
      case 'advanced':
        return 'bg-destructive/10 text-destructive';
      default:
        return 'bg-muted text-text-secondary';
    }
  };

  return (
    <article className="group bg-card border border-border rounded-lg overflow-hidden hover:shadow-brand-lg transition-smooth">
      <Link href="/single-article" className="block">
        <div className="relative h-48 overflow-hidden">
          <AppImage
            src={article.image}
            alt={article.alt}
            className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
          />
          {article.isTrending && (
            <div className="absolute top-3 left-3 flex items-center gap-1 px-3 py-1 bg-destructive text-destructive-foreground rounded-full text-xs font-semibold">
              <Icon name="FireIcon" size={14} variant="solid" />
              Trending
            </div>
          )}
          <div className="absolute top-3 right-3 px-3 py-1 bg-secondary/90 text-secondary-foreground rounded-full text-xs font-medium">
            {article.category}
          </div>
        </div>
      </Link>

      <div className="p-5">
        <Link href="/single-article">
          <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-smooth line-clamp-2">
            {article.title}
          </h3>
        </Link>

        <p className="text-text-secondary text-sm mb-4 line-clamp-2">
          {article.excerpt}
        </p>

        <div className="flex items-center gap-2 mb-4">
          <span className={`px-2 py-1 rounded text-xs font-medium ${getDifficultyColor(article.difficulty)}`}>
            {article.difficulty.charAt(0).toUpperCase() + article.difficulty.slice(1)}
          </span>
          <div className="flex items-center gap-1 text-text-secondary text-xs">
            <Icon name="ClockIcon" size={14} />
            <span>{article.readTime} min read</span>
          </div>
          <div className="flex items-center gap-1 text-text-secondary text-xs">
            <Icon name="EyeIcon" size={14} />
            <span>{article.views.toLocaleString()}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-border">
          <Link href="/single-article" className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full overflow-hidden">
              <AppImage
                src={article.authorImage}
                alt={article.authorAlt}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{article.author}</p>
              <p className="text-xs text-text-secondary">{article.publishDate}</p>
            </div>
          </Link>

          {isHydrated ? (
            <button
              onClick={(e) => {
                e.preventDefault();
                onBookmark(article.id);
              }}
              className="p-2 hover:bg-muted rounded-lg transition-smooth"
              aria-label={article.isBookmarked ? 'Remove bookmark' : 'Add bookmark'}
            >
              <Icon
                name="BookmarkIcon"
                size={20}
                variant={article.isBookmarked ? 'solid' : 'outline'}
                className={article.isBookmarked ? 'text-accent' : 'text-text-secondary'}
              />
            </button>
          ) : (
            <div className="p-2">
              <Icon name="BookmarkIcon" size={20} className="text-text-secondary" />
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

export default ArticleCard;