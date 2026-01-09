import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface HeroSectionProps {
  className?: string;
}

const HeroSection = ({ className = '' }: HeroSectionProps) => {
  return (
    <section className={`relative bg-gradient-to-br from-primary/10 via-background to-accent/5 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full">
              <Icon name="SparklesIcon" size={20} className="text-primary" />
              <span className="text-sm font-semibold text-primary">Your Financial Journey Starts Here</span>
            </div>
            
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground leading-tight">
              Building Wealth,{' '}
              <span className="text-primary">Building Community</span>
            </h1>
            
            <p className="text-lg lg:text-xl text-text-secondary leading-relaxed">
              Transform complex financial concepts into accessible, actionable content. African solutions for African challenges—empowering your journey to financial prosperity.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/blog-hub"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-smooth shadow-brand"
              >
                Start Learning
                <Icon name="ArrowRightIcon" size={20} />
              </Link>
              
              <Link
                href="/about"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-secondary-foreground font-semibold rounded-lg hover:bg-secondary/90 transition-smooth"
              >
                Our Story
                <Icon name="BookOpenIcon" size={20} />
              </Link>
            </div>
            
            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-border">
              <div className="flex items-center gap-2">
                <Icon name="UserGroupIcon" size={24} className="text-primary" />
                <div>
                  <p className="text-2xl font-bold text-foreground">50K+</p>
                  <p className="text-sm text-text-secondary">Active Readers</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Icon name="DocumentTextIcon" size={24} className="text-accent" />
                <div>
                  <p className="text-2xl font-bold text-foreground">500+</p>
                  <p className="text-sm text-text-secondary">Articles Published</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <Icon name="StarIcon" size={24} className="text-warning" />
                <div>
                  <p className="text-2xl font-bold text-foreground">4.9/5</p>
                  <p className="text-sm text-text-secondary">Reader Rating</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Visual */}
          <div className="relative">
            <div className="relative bg-gradient-to-br from-primary to-accent rounded-2xl p-8 shadow-brand-lg">
              <div className="space-y-4">
                <div className="bg-background/95 backdrop-blur-sm rounded-xl p-6 shadow-brand">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-success/20 rounded-full flex items-center justify-center">
                      <Icon name="TrendingUpIcon" size={24} className="text-success" />
                    </div>
                    <div>
                      <p className="text-sm text-text-secondary">Monthly Savings</p>
                      <p className="text-xl font-bold text-foreground">₦45,000</p>
                    </div>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full w-3/4 bg-success rounded-full"></div>
                  </div>
                </div>
                
                <div className="bg-background/95 backdrop-blur-sm rounded-xl p-6 shadow-brand">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                      <Icon name="AcademicCapIcon" size={24} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-text-secondary">Learning Progress</p>
                      <p className="text-xl font-bold text-foreground">12 Guides Completed</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className="flex-1 h-2 bg-primary rounded-full"></div>
                    ))}
                  </div>
                </div>
                
                <div className="bg-background/95 backdrop-blur-sm rounded-xl p-6 shadow-brand">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center">
                      <Icon name="RocketLaunchIcon" size={24} className="text-accent" />
                    </div>
                    <div>
                      <p className="text-sm text-text-secondary">Side Hustle Income</p>
                      <p className="text-xl font-bold text-foreground">₦120,000/mo</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent/20 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/20 rounded-full blur-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;