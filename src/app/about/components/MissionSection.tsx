import Icon from '@/components/ui/AppIcon';

interface MissionCardProps {
  icon: string;
  title: string;
  description: string;
}

const MissionCard = ({ icon, title, description }: MissionCardProps) => {
  return (
    <div className="bg-card border border-border rounded-xl p-6 hover:shadow-brand-lg transition-smooth">
      <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
        <Icon name={icon as any} size={28} className="text-primary" />
      </div>
      <h3 className="text-xl font-bold text-foreground mb-3">{title}</h3>
      <p className="text-text-secondary leading-relaxed">{description}</p>
    </div>
  );
};

interface MissionSectionProps {
  className?: string;
}

const MissionSection = ({ className = '' }: MissionSectionProps) => {
  const missions = [
    {
      icon: 'AcademicCapIcon',
      title: 'Financial Education',
      description: 'Transforming complex financial concepts into accessible, actionable content specifically designed for African audiences.'
    },
    {
      icon: 'UserGroupIcon',
      title: 'Community Building',
      description: 'Creating a supportive network where Africans share experiences, celebrate wins, and learn from each other\'s financial journeys.'
    },
    {
      icon: 'LightBulbIcon',
      title: 'Innovation Focus',
      description: 'Highlighting mobile money ecosystems, digital finance opportunities, and entrepreneurial pathways unique to African markets.'
    },
    {
      icon: 'ShieldCheckIcon',
      title: 'Trust & Transparency',
      description: 'Providing honest, realistic guidance that respects cultural contexts while delivering globally-relevant financial strategies.'
    }
  ];

  return (
    <section className={`py-16 lg:py-24 bg-surface ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            What Drives Us
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            We go beyond typical finance blogs by addressing unique economic realities, mobile money ecosystems, and entrepreneurial opportunities across the continent.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {missions.map((mission, index) => (
            <MissionCard key={index} {...mission} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MissionSection;