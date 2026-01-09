import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface TrendingTopic {
  id: number;
  title: string;
  category: string;
  views: string;
  trending: boolean;
  icon: string;
}

interface TrendingTopicsProps {
  className?: string;
}

const TrendingTopics = ({ className = '' }: TrendingTopicsProps) => {
  const trendingTopics: TrendingTopic[] = [
    {
      id: 1,
      title: "Crypto Regulations in Africa: What You Need to Know",
      category: "FinTech",
      views: "12.5K",
      trending: true,
      icon: "ShieldCheckIcon"
    },
    {
      id: 2,
      title: "Tax Season 2025: Essential Tips for Freelancers",
      category: "Personal Finance",
      views: "8.3K",
      trending: true,
      icon: "DocumentTextIcon"
    },
    {
      id: 3,
      title: "Best Investment Opportunities This Quarter",
      category: "Investing",
      views: "15.7K",
      trending: true,
      icon: "TrendingUpIcon"
    },
    {
      id: 4,
      title: "How to Protect Yourself from Mobile Money Scams",
      category: "Security",
      views: "9.2K",
      trending: true,
      icon: "LockClosedIcon"
    }
  ];

  return (
    <section className={`bg-surface py-16 lg:py-24 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-cta/10 rounded-full mb-6">
              <Icon name="BoltIcon" size={20} className="text-cta" />
              <span className="text-sm font-semibold text-cta">Trending Now</span>
            </div>
            
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              What's Hot in African Finance
            </h2>
            
            <p className="text-lg text-text-secondary mb-8">
              Stay updated with the latest financial news, trends, and opportunities across the continent
            </p>

            {/* Trending List */}
            <div className="space-y-4">
              {trendingTopics.map((topic, index) => (
                <Link
                  key={topic.id}
                  href="/single-article"
                  className="group flex items-start gap-4 p-4 bg-card border border-border rounded-lg hover:shadow-brand transition-smooth"
                >
                  <div className="flex items-center justify-center w-10 h-10 bg-cta/10 text-cta rounded-lg font-bold flex-shrink-0">
                    {index + 1}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-semibold rounded">
                        {topic.category}
                      </span>
                      {topic.trending && (
                        <span className="flex items-center gap-1 text-cta text-xs font-semibold">
                          <Icon name="FireIcon" size={14} />
                          Trending
                        </span>
                      )}
                    </div>
                    
                    <h3 className="text-base font-bold text-foreground group-hover:text-primary transition-smooth mb-2">
                      {topic.title}
                    </h3>
                    
                    <div className="flex items-center gap-4 text-sm text-text-secondary">
                      <span className="flex items-center gap-1">
                        <Icon name="EyeIcon" size={16} />
                        {topic.views} views
                      </span>
                    </div>
                  </div>
                  
                  <Icon 
                    name="ArrowRightIcon" 
                    size={20} 
                    className="text-text-secondary group-hover:text-primary group-hover:translate-x-1 transition-smooth flex-shrink-0"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* Right Stats */}
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-8 text-white">
              <Icon name="NewspaperIcon" size={40} className="mb-4 opacity-80" />
              <p className="text-4xl font-bold mb-2">500+</p>
              <p className="text-white/90">Articles Published</p>
              <p className="text-sm text-white/70 mt-2">Updated weekly with fresh content</p>
            </div>

            <div className="bg-gradient-to-br from-accent to-accent/80 rounded-2xl p-8 text-white">
              <Icon name="UserGroupIcon" size={40} className="mb-4 opacity-80" />
              <p className="text-4xl font-bold mb-2">50K+</p>
              <p className="text-white/90">Active Readers</p>
              <p className="text-sm text-white/70 mt-2">Growing community daily</p>
            </div>

            <div className="bg-gradient-to-br from-success to-success/80 rounded-2xl p-8 text-white">
              <Icon name="ChatBubbleLeftRightIcon" size={40} className="mb-4 opacity-80" />
              <p className="text-4xl font-bold mb-2">10K+</p>
              <p className="text-white/90">Comments</p>
              <p className="text-sm text-white/70 mt-2">Engaged discussions</p>
            </div>

            <div className="bg-gradient-to-br from-trust to-trust/80 rounded-2xl p-8 text-white">
              <Icon name="GlobeAltIcon" size={40} className="mb-4 opacity-80" />
              <p className="text-4xl font-bold mb-2">15+</p>
              <p className="text-white/90">Countries</p>
              <p className="text-sm text-white/70 mt-2">Across Africa</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrendingTopics;