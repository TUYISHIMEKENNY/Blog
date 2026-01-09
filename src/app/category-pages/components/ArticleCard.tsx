import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface ArticleCardProps {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  alt: string;
  author: {
    name: string;
    avatar: string;
    avatarAlt: string;
  };
  readTime: string;
  difficulty: string;
  region: string;
  publishedDate: string;
  isTrending?: boolean;
}

const ArticleCard = ({
  slug,
  title,
  excerpt,
  image,
  alt,
  author,
  readTime,
  difficulty,
  region,
  publishedDate,
  isTrending = false
}: ArticleCardProps) => {
  const difficultyColors = {
    beginner: 'bg-success/10 text-success',
    intermediate: 'bg-accent/10 text-accent',
    advanced: 'bg-destructive/10 text-destructive'
  };

  return (
    <article className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-brand-lg transition-smooth group">
      <Link href={`/single-article?slug=${slug}`} className="block">
        <div className="relative h-48 overflow-hidden">
          <AppImage
            src={image}
            alt={alt}
            className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
          />
          {isTrending && (
            <div className="absolute top-4 left-4 px-3 py-1.5 bg-destructive text-destructive-foreground rounded-full flex items-center gap-1.5 text-sm font-semibold">
              <Icon name="FireIcon" size={16} variant="solid" />
              Trending
            </div>
          )}
          <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium ${difficultyColors[difficulty as keyof typeof difficultyColors]}`}>
            {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="flex items-center gap-2">
              <Icon name="ClockIcon" size={16} className="text-text-secondary" />
              <span className="text-sm text-text-secondary">{readTime}</span>
            </div>
            <div className="flex items-center gap-2">
              <Icon name="MapPinIcon" size={16} className="text-text-secondary" />
              <span className="text-sm text-text-secondary">{region}</span>
            </div>
          </div>

          <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-smooth line-clamp-2">
            {title}
          </h3>
          <p className="text-text-secondary mb-4 line-clamp-2">
            {excerpt}
          </p>

          <div className="flex items-center justify-between pt-4 border-t border-border">
            <div className="flex items-center gap-3">
              <AppImage
                src={author.avatar}
                alt={author.avatarAlt}
                className="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-medium text-foreground">{author.name}</p>
                <p className="text-xs text-text-secondary">{publishedDate}</p>
              </div>
            </div>
            <Icon 
              name="ArrowRightIcon" 
              size={20} 
              className="text-primary group-hover:translate-x-1 transition-smooth" 
            />
          </div>
        </div>
      </Link>
    </article>
  );
};

export default ArticleCard;