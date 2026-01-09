import Icon from '@/components/ui/AppIcon';

interface InsightCardProps {
  icon: string;
  title: string;
  stats: string;
  description: string;
}

const InsightCard = ({ icon, title, stats, description }: InsightCardProps) => {
  return (
    <div className="bg-card border border-border rounded-xl p-6 hover:shadow-brand transition-smooth">
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
          <Icon name={icon as any} size={24} className="text-accent" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-bold text-foreground mb-1">{title}</h3>
          <p className="text-2xl font-bold text-primary">{stats}</p>
        </div>
      </div>
      <p className="text-text-secondary text-sm leading-relaxed">{description}</p>
    </div>
  );
};

interface LandscapeSectionProps {
  className?: string;
}

const LandscapeSection = ({ className = '' }: LandscapeSectionProps) => {
  const insights = [
    {
      icon: 'DevicePhoneMobileIcon',
      title: 'Mobile Money Revolution',
      stats: '500M+',
      description: 'Active mobile money accounts across Africa, transforming how people save, send, and invest money daily.'
    },
    {
      icon: 'BuildingStorefrontIcon',
      title: 'Entrepreneurship Growth',
      stats: '44M',
      description: 'Small and medium enterprises driving economic growth, with 80% seeking better financial management tools.'
    },
    {
      icon: 'BanknotesIcon',
      title: 'Financial Inclusion Gap',
      stats: '57%',
      description: 'Of African adults now have access to financial services, up from 23% in 2011, but gaps remain in rural areas.'
    },
    {
      icon: 'ChartBarIcon',
      title: 'Digital Finance Adoption',
      stats: '65%',
      description: 'Growth in digital financial services usage year-over-year, accelerated by pandemic and smartphone penetration.'
    },
    {
      icon: 'UserGroupIcon',
      title: 'Youth Population',
      stats: '60%',
      description: 'Of Africa\'s population is under 25, representing massive opportunity for financial education and digital adoption.'
    },
    {
      icon: 'GlobeAltIcon',
      title: 'Cross-Border Transactions',
      stats: '$100B',
      description: 'Annual remittances to Africa, with mobile solutions reducing costs and increasing accessibility for families.'
    }
  ];

  return (
    <section className={`py-16 lg:py-24 bg-background ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Understanding Africa's Financial Landscape
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            We navigate unique economic realities, mobile money ecosystems, and entrepreneurial opportunities that define African markets
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {insights.map((insight, index) => (
            <InsightCard key={index} {...insight} />
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-8 lg:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
              Why African-Focused Financial Education Matters
            </h3>
            <p className="text-text-secondary leading-relaxed mb-6">
              Generic financial advice doesn't account for mobile money ecosystems, informal economies, multi-currency challenges, or the unique entrepreneurial spirit that defines African markets. We provide context-aware guidance that respects cultural values while embracing innovation.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="px-4 py-2 bg-background rounded-lg border border-border">
                <span className="text-sm font-semibold text-foreground">Mobile-First Solutions</span>
              </div>
              <div className="px-4 py-2 bg-background rounded-lg border border-border">
                <span className="text-sm font-semibold text-foreground">Local Market Expertise</span>
              </div>
              <div className="px-4 py-2 bg-background rounded-lg border border-border">
                <span className="text-sm font-semibold text-foreground">Community-Driven</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LandscapeSection;