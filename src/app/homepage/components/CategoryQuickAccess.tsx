import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface Category {
  id: number;
  name: string;
  description: string;
  icon: string;
  articleCount: number;
  color: string;
}

interface CategoryQuickAccessProps {
  className?: string;
}

const CategoryQuickAccess = ({ className = '' }: CategoryQuickAccessProps) => {
  const categories: Category[] = [
    {
      id: 1,
      name: "Personal Finance",
      description: "Budgeting, saving, and money management tips",
      icon: "BanknotesIcon",
      articleCount: 87,
      color: "bg-primary/10 text-primary"
    },
    {
      id: 2,
      name: "Entrepreneurship",
      description: "Start and grow your business successfully",
      icon: "RocketLaunchIcon",
      articleCount: 64,
      color: "bg-accent/10 text-accent"
    },
    {
      id: 3,
      name: "Investing",
      description: "Build wealth through smart investments",
      icon: "ChartBarIcon",
      articleCount: 52,
      color: "bg-success/10 text-success"
    },
    {
      id: 4,
      name: "FinTech",
      description: "Digital finance and mobile money solutions",
      icon: "DevicePhoneMobileIcon",
      articleCount: 43,
      color: "bg-trust/10 text-trust"
    },
    {
      id: 5,
      name: "Career Growth",
      description: "Advance your career and increase income",
      icon: "BriefcaseIcon",
      articleCount: 38,
      color: "bg-warning/10 text-warning"
    },
    {
      id: 6,
      name: "Side Hustles",
      description: "Extra income opportunities and ideas",
      icon: "CurrencyDollarIcon",
      articleCount: 71,
      color: "bg-earth-brown/10 text-earth-brown"
    }
  ];

  return (
    <section className={`bg-surface py-16 lg:py-24 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <Icon name="Squares2X2Icon" size={20} className="text-primary" />
            <span className="text-sm font-semibold text-primary">Explore Topics</span>
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Browse by Category
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Find content tailored to your financial goals and interests
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              href="/category-pages"
              className="group bg-card border border-border rounded-xl p-6 hover:shadow-brand-lg transition-smooth"
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 ${category.color} rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-smooth`}>
                  <Icon name={category.icon as any} size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-smooth">
                    {category.name}
                  </h3>
                  <p className="text-sm text-text-secondary mb-3">
                    {category.description}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-primary">
                      {category.articleCount} articles
                    </span>
                    <Icon name="ArrowRightIcon" size={16} className="text-primary group-hover:translate-x-1 transition-smooth" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Categories */}
        <div className="text-center mt-12">
          <Link
            href="/category-pages"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-smooth"
          >
            View All Categories
            <Icon name="ArrowRightIcon" size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CategoryQuickAccess;