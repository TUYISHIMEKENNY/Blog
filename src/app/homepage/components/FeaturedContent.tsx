import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface Article {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  image: string;
  alt: string;
  author: string;
  date: string;
  featured: boolean;
}

interface FeaturedContentProps {
  className?: string;
}

const FeaturedContent = ({ className = '' }: FeaturedContentProps) => {
  const featuredArticles: Article[] = [
  {
    id: 1,
    title: "How Mobile Money is Revolutionizing African Banking",
    excerpt: "Discover how M-Pesa, MTN Mobile Money, and other platforms are transforming financial inclusion across the continent, making banking accessible to millions.",
    category: "FinTech",
    readTime: "8 min read",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_11ac42a5b-1763301932122.png",
    alt: "African woman in yellow top using smartphone for mobile money transaction in modern office",
    author: "Amara Okafor",
    date: "Nov 20, 2025",
    featured: true
  },
  {
    id: 2,
    title: "10 Side Hustles That Actually Work in Nigeria",
    excerpt: "Real success stories and practical strategies from Nigerians earning extra income through proven side businesses and digital opportunities.",
    category: "Entrepreneurship",
    readTime: "12 min read",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1378801e9-1763300782856.png",
    alt: "Young Nigerian entrepreneur working on laptop in vibrant coworking space with colorful wall art",
    author: "Kwame Mensah",
    date: "Nov 18, 2025",
    featured: true
  },
  {
    id: 3,
    title: "Building Your First Investment Portfolio: A Beginner's Guide",
    excerpt: "Step-by-step guidance on starting your investment journey with as little as ₦5,000, including stocks, bonds, and mutual funds.",
    category: "Investing",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1634097537825-b446635b2f7f",
    alt: "Financial charts and graphs displayed on tablet screen showing investment portfolio growth",
    author: "Fatima Hassan",
    date: "Nov 15, 2025",
    featured: true
  }];


  return (
    <section className={`bg-background py-16 lg:py-24 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full mb-4">
            <Icon name="FireIcon" size={20} className="text-accent" />
            <span className="text-sm font-semibold text-accent">Featured Content</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Latest Financial Insights
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Expert-curated content to help you make smarter financial decisions
          </p>
        </div>

        {/* Featured Articles Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {featuredArticles.map((article) =>
          <Link
            key={article.id}
            href="/single-article"
            className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-brand-lg transition-smooth">

              {/* Image */}
              <div className="relative h-48 overflow-hidden bg-muted">
                <AppImage
                src={article.image}
                alt={article.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-smooth" />

                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded-full">
                    {article.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-smooth line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-text-secondary mb-4 line-clamp-3">
                  {article.excerpt}
                </p>

                {/* Meta */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                      <Icon name="UserIcon" size={16} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{article.author}</p>
                      <p className="text-xs text-text-secondary">{article.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-text-secondary">
                    <Icon name="ClockIcon" size={16} />
                    <span className="text-sm">{article.readTime}</span>
                  </div>
                </div>
              </div>
            </Link>
          )}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link
            href="/blog-hub"
            className="inline-flex items-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground font-semibold rounded-lg hover:bg-secondary/90 transition-smooth shadow-brand">

            View All Articles
            <Icon name="ArrowRightIcon" size={20} />
          </Link>
        </div>
      </div>
    </section>);

};

export default FeaturedContent;