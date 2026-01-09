interface TimelineItemProps {
  year: string;
  title: string;
  description: string;
  isLast?: boolean;
}

const TimelineItem = ({ year, title, description, isLast = false }: TimelineItemProps) => {
  return (
    <div className="relative flex gap-6 pb-12">
      {/* Timeline Line */}
      {!isLast && (
        <div className="absolute left-6 top-12 bottom-0 w-0.5 bg-border"></div>
      )}
      
      {/* Year Badge */}
      <div className="flex-shrink-0">
        <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-brand">
          <span className="text-sm font-bold text-primary-foreground">{year}</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 pt-1">
        <h3 className="text-xl font-bold text-foreground mb-2">{title}</h3>
        <p className="text-text-secondary leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

interface TimelineSectionProps {
  className?: string;
}

const TimelineSection = ({ className = '' }: TimelineSectionProps) => {
  const milestones = [
    {
      year: '2020',
      title: 'The Beginning',
      description: 'MoneyWay Africa was founded with a vision to democratize financial education across the continent, starting with a small team of passionate financial educators.'
    },
    {
      year: '2021',
      title: 'Community Growth',
      description: 'Reached 500,000 monthly readers and launched our mobile money security guides, becoming a trusted resource for digital finance safety.'
    },
    {
      year: '2022',
      title: 'Expert Network',
      description: 'Expanded our contributor network to 30+ African financial experts and launched country-specific financial guides for 15 African nations.'
    },
    {
      year: '2023',
      title: 'Recognition & Partnerships',
      description: 'Featured in major African tech publications and formed partnerships with leading FinTech companies to provide exclusive insights to our community.'
    },
    {
      year: '2024',
      title: 'Milestone Achievement',
      description: 'Surpassed 5 million monthly readers, launched interactive financial calculators, and expanded our team to 50+ expert contributors across Africa.'
    }
  ];

  return (
    <section className={`py-16 lg:py-24 bg-background ${className}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Our Journey
          </h2>
          <p className="text-lg text-text-secondary">
            From humble beginnings to becoming Africa's trusted financial education platform
          </p>
        </div>

        <div className="relative">
          {milestones.map((milestone, index) => (
            <TimelineItem
              key={index}
              {...milestone}
              isLast={index === milestones.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;