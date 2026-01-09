import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface Partnership {
  name: string;
  type: string;
  description: string;
  logo: string;
  alt: string;
}

interface MediaMention {
  publication: string;
  title: string;
  date: string;
  link: string;
}

interface PartnershipsSectionProps {
  className?: string;
}

const PartnershipsSection = ({ className = '' }: PartnershipsSectionProps) => {
  const partnerships: Partnership[] = [
  {
    name: 'African FinTech Alliance',
    type: 'Strategic Partner',
    description: 'Collaborating to provide exclusive insights on emerging FinTech trends and digital finance innovations across Africa.',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_10478aea9-1764154835457.png",
    alt: 'Modern fintech company logo with geometric shapes in blue and green'
  },
  {
    name: 'Pan-African Development Bank',
    type: 'Content Partner',
    description: 'Joint initiatives on financial literacy programs and entrepreneurship education for small business owners.',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1b827a372-1764154836153.png",
    alt: 'Professional banking institution logo with gold and navy blue colors'
  },
  {
    name: 'Mobile Money Association',
    type: 'Research Partner',
    description: 'Providing data-driven insights on mobile money adoption, security best practices, and user behavior trends.',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_12d9a1e50-1764154835883.png",
    alt: 'Mobile payment technology logo with smartphone icon in vibrant orange'
  },
  {
    name: 'African Entrepreneurs Network',
    type: 'Community Partner',
    description: 'Supporting startup founders with financial planning resources and connecting them with our expert community.',
    logo: "https://img.rocket.new/generatedImages/rocket_gen_img_1ee7ad454-1764154835315.png",
    alt: 'Entrepreneurship network logo featuring connected nodes in green and yellow'
  }];


  const mediaMentions: MediaMention[] = [
  {
    publication: 'TechCrunch Africa',
    title: 'MoneyWay Africa: Democratizing Financial Education Across the Continent',
    date: 'March 2024',
    link: '#'
  },
  {
    publication: 'African Business Magazine',
    title: 'Top 10 FinTech Education Platforms Transforming African Markets',
    date: 'February 2024',
    link: '#'
  },
  {
    publication: 'Forbes Africa',
    title: 'How Digital Platforms Are Bridging Africa\'s Financial Literacy Gap',
    date: 'January 2024',
    link: '#'
  },
  {
    publication: 'The Africa Report',
    title: 'Mobile Money Education: MoneyWay Africa Leads the Charge',
    date: 'December 2023',
    link: '#'
  }];


  return (
    <section className={`py-16 lg:py-24 bg-surface ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Partnerships */}
        <div className="mb-16 lg:mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Our Strategic Partnerships
            </h2>
            <p className="text-lg text-text-secondary max-w-3xl mx-auto">
              Collaborating with leading organizations to deliver comprehensive financial education and insights
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {partnerships.map((partner, index) =>
            <div
              key={index}
              className="bg-card border border-border rounded-xl p-6 hover:shadow-brand-lg transition-smooth">

                <div className="flex items-start gap-4 mb-4">
                  <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-muted">
                    <AppImage
                    src={partner.logo}
                    alt={partner.alt}
                    className="w-full h-full object-cover" />

                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-foreground mb-1">{partner.name}</h3>
                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full">
                      {partner.type}
                    </span>
                  </div>
                </div>
                <p className="text-text-secondary text-sm leading-relaxed">{partner.description}</p>
              </div>
            )}
          </div>
        </div>

        {/* Media Coverage */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Press & Media Coverage
            </h2>
            <p className="text-lg text-text-secondary max-w-3xl mx-auto">
              Recognition from leading African and international publications
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {mediaMentions.map((mention, index) =>
            <a
              key={index}
              href={mention.link}
              className="bg-card border border-border rounded-xl p-6 hover:shadow-brand-lg transition-smooth group">

                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Icon name="NewspaperIcon" size={20} className="text-accent" />
                    <span className="text-sm font-semibold text-accent">{mention.publication}</span>
                  </div>
                  <span className="text-xs text-text-secondary">{mention.date}</span>
                </div>
                <h3 className="text-base font-bold text-foreground mb-2 group-hover:text-primary transition-smooth">
                  {mention.title}
                </h3>
                <div className="flex items-center gap-2 text-primary text-sm font-medium">
                  <span>Read article</span>
                  <Icon name="ArrowRightIcon" size={16} className="group-hover:translate-x-1 transition-smooth" />
                </div>
              </a>
            )}
          </div>
        </div>

        {/* Speaking Engagements */}
        <div className="mt-16 bg-gradient-to-br from-accent/5 to-primary/5 rounded-2xl p-8 lg:p-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
              Speaking Engagements & Events
            </h3>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Our team regularly speaks at major African financial and technology conferences
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-background rounded-xl p-6 text-center">
              <Icon name="MicrophoneIcon" size={32} className="text-primary mx-auto mb-3" />
              <h4 className="font-bold text-foreground mb-2">Africa Tech Summit</h4>
              <p className="text-sm text-text-secondary">Keynote on Digital Finance Innovation</p>
            </div>
            <div className="bg-background rounded-xl p-6 text-center">
              <Icon name="AcademicCapIcon" size={32} className="text-accent mx-auto mb-3" />
              <h4 className="font-bold text-foreground mb-2">FinTech Africa Conference</h4>
              <p className="text-sm text-text-secondary">Panel on Financial Literacy</p>
            </div>
            <div className="bg-background rounded-xl p-6 text-center">
              <Icon name="UserGroupIcon" size={32} className="text-success mx-auto mb-3" />
              <h4 className="font-bold text-foreground mb-2">African Startup Summit</h4>
              <p className="text-sm text-text-secondary">Workshop on Business Finance</p>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default PartnershipsSection;