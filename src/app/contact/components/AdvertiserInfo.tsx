import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface Stat {
  id: string;
  value: string;
  label: string;
  icon: string;
}

interface Package {
  id: string;
  name: string;
  description: string;
  features: string[];
  cta: string;
}

interface AdvertiserInfoProps {
  className?: string;
}

const AdvertiserInfo: React.FC<AdvertiserInfoProps> = ({ className = '' }) => {
  const audienceStats: Stat[] = [
    {
      id: '1',
      value: '500K+',
      label: 'Monthly Readers',
      icon: 'UserGroupIcon'
    },
    {
      id: '2',
      value: '65%',
      label: 'Mobile Users',
      icon: 'DevicePhoneMobileIcon'
    },
    {
      id: '3',
      value: '25-40',
      label: 'Age Range',
      icon: 'ChartBarIcon'
    },
    {
      id: '4',
      value: '15+',
      label: 'African Countries',
      icon: 'GlobeAltIcon'
    }
  ];

  const packages: Package[] = [
    {
      id: '1',
      name: 'Display Advertising',
      description: 'Banner ads, sidebar placements, and native advertising across our platform',
      features: [
        'Premium ad placements on high-traffic pages',
        'Responsive ad formats for all devices',
        'Detailed performance analytics',
        'Geographic and demographic targeting'
      ],
      cta: 'View Ad Specs'
    },
    {
      id: '2',
      name: 'Sponsored Content',
      description: 'Branded articles and educational content that aligns with our editorial standards',
      features: [
        'Professional content creation by our team',
        'SEO optimization and promotion',
        'Social media amplification',
        'Permanent placement in relevant categories'
      ],
      cta: 'See Examples'
    },
    {
      id: '3',
      name: 'Newsletter Sponsorship',
      description: 'Reach our engaged email subscribers with targeted messaging',
      features: [
        'Dedicated email blasts to 100K+ subscribers',
        'Featured placement in weekly newsletters',
        'Custom HTML email design',
        'Click-through tracking and reporting'
      ],
      cta: 'View Rates'
    },
    {
      id: '4',
      name: 'Custom Campaigns',
      description: 'Tailored marketing solutions including webinars, events, and multi-channel campaigns',
      features: [
        'Co-branded educational webinars',
        'Event sponsorship opportunities',
        'Social media takeovers',
        'Influencer partnerships'
      ],
      cta: 'Discuss Options'
    }
  ];

  return (
    <section className={`py-16 lg:py-20 bg-background ${className}`}>
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Partner With MoneyWay Africa
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Reach Africa's most engaged financial education audience with authentic, trusted advertising solutions
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {audienceStats.map((stat) => (
            <div
              key={stat.id}
              className="bg-card border border-border rounded-xl p-6 text-center hover:border-primary hover:shadow-brand transition-smooth"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name={stat.icon as any} size={24} className="text-primary" />
              </div>
              <div className="text-3xl font-bold text-foreground mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-text-secondary">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
            Advertising Solutions
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className="bg-card border border-border rounded-xl p-8 hover:border-primary hover:shadow-brand-lg transition-smooth"
              >
                <h4 className="text-xl font-semibold text-foreground mb-3">
                  {pkg.name}
                </h4>
                <p className="text-text-secondary mb-6 leading-relaxed">
                  {pkg.description}
                </p>
                <ul className="space-y-3 mb-6">
                  {pkg.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <Icon name="CheckCircleIcon" size={18} className="text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className="w-full px-6 py-3 bg-muted text-foreground font-medium rounded-lg hover:bg-primary hover:text-primary-foreground transition-smooth">
                  {pkg.cta}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-primary/10 via-background to-accent/5 border border-primary/20 rounded-xl p-8 lg:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <Icon name="SparklesIcon" size={48} className="text-primary mx-auto mb-6" />
            <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
              Why Advertise With Us?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">92%</div>
                <div className="text-sm text-text-secondary">Trust Our Content</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">4.5min</div>
                <div className="text-sm text-text-secondary">Avg. Time on Page</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">78%</div>
                <div className="text-sm text-text-secondary">Return Visitors</div>
              </div>
            </div>
            <p className="text-text-secondary mb-6 leading-relaxed">
              Our audience actively seeks financial solutions and trusts our recommendations. Partner with us to reach decision-makers across Africa who are ready to take action on their financial goals.
            </p>
            <a
              href="#contact-form"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-smooth shadow-brand"
            >
              <Icon name="RocketLaunchIcon" size={20} />
              Request Media Kit
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdvertiserInfo;