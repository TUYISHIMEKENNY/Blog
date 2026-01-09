import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface TrendingArticle {
  id: string;
  title: string;
  image: string;
  alt: string;
  category: string;
  readTime: number;
  views: number;
}

interface TrendingSectionProps {
  articles: TrendingArticle[];
}

const TrendingSection = ({ articles }: TrendingSectionProps) => {
  return (
    <section className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center gap-2 mb-6">
        <Icon name="FireIcon" size={24} variant="solid" className="text-destructive" />
        <h2 className="text-2xl font-bold text-foreground">Trending Now</h2>
      </div>

      <div className="space-y-4">
        {articles.map((article, index) => (
          <Link
            key={article.id}
            href="/single-article"
            className="flex gap-4 group hover:bg-muted p-3 rounded-lg transition-smooth"
          >
            <div className="flex-shrink-0 w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
              <span className="text-2xl font-bold text-primary">{index + 1}</span>
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground group-hover:text-primary transition-smooth line-clamp-2 mb-1">
                {article.title}
              </h3>
              <div className="flex items-center gap-3 text-xs text-text-secondary">
                <span className="px-2 py-0.5 bg-surface rounded">{article.category}</span>
                <div className="flex items-center gap-1">
                  <Icon name="ClockIcon" size={12} />
                  <span>{article.readTime} min</span>
                </div>
                <div className="flex items-center gap-1">
                  <Icon name="EyeIcon" size={12} />
                  <span>{article.views.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden">
              <AppImage
                src={article.image}
                alt={article.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default TrendingSection;