import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';

interface Article {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  readTime: number;
  image: string;
  alt: string;
  slug: string;
}

interface RelatedArticlesProps {
  articles: Article[];
}

export default function RelatedArticles({ articles }: RelatedArticlesProps) {
  return (
    <div className="bg-surface py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-8">
          Related Articles
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <Link
              key={article.id}
              href={`/single-article?slug=${article.slug}`}
              className="group bg-card border border-border rounded-lg overflow-hidden hover:shadow-brand-lg transition-smooth"
            >
              <div className="aspect-video overflow-hidden bg-muted">
                <AppImage
                  src={article.image}
                  alt={article.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-smooth"
                />
              </div>

              <div className="p-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-medium text-primary">
                    {article.category}
                  </span>
                  <span className="text-xs text-text-secondary">
                    {article.readTime} min read
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-smooth">
                  {article.title}
                </h3>

                <p className="text-sm text-text-secondary line-clamp-2">
                  {article.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}