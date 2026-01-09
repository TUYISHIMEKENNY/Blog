import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  alt: string;
  credentials: string[];
  social: {
    linkedin?: string;
    twitter?: string;
  };
}

interface TeamCardProps {
  member: TeamMember;
}

const TeamCard = ({ member }: TeamCardProps) => {
  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden hover:shadow-brand-lg transition-smooth">
      <div className="relative h-64 overflow-hidden">
        <AppImage
          src={member.image}
          alt={member.alt}
          className="w-full h-full object-cover" />

      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-foreground mb-1">{member.name}</h3>
        <p className="text-sm font-semibold text-primary mb-3">{member.role}</p>
        <p className="text-text-secondary text-sm leading-relaxed mb-4">{member.bio}</p>
        
        <div className="space-y-2 mb-4">
          {member.credentials.map((credential, index) =>
          <div key={index} className="flex items-start gap-2">
              <Icon name="CheckBadgeIcon" size={16} className="text-success mt-0.5 flex-shrink-0" />
              <span className="text-xs text-text-secondary">{credential}</span>
            </div>
          )}
        </div>

        <div className="flex gap-3 pt-4 border-t border-border">
          {member.social.linkedin &&
          <a
            href={member.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-smooth"
            aria-label={`${member.name}'s LinkedIn profile`}>

              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          }
          {member.social.twitter &&
          <a
            href={member.social.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-smooth"
            aria-label={`${member.name}'s Twitter profile`}>

              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
              </svg>
            </a>
          }
        </div>
      </div>
    </div>);

};

interface TeamSectionProps {
  className?: string;
}

const TeamSection = ({ className = '' }: TeamSectionProps) => {
  const teamMembers: TeamMember[] = [
  {
    name: 'Amara Okafor',
    role: 'Founder & Chief Financial Educator',
    bio: 'Former investment banker with 15 years of experience across African markets. Passionate about democratizing financial knowledge.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1fca82876-1763294352035.png",
    alt: 'Professional African woman with natural hair in burgundy blazer smiling confidently in modern office',
    credentials: [
    'MBA in Finance, Lagos Business School',
    'Certified Financial Planner (CFP)',
    'Former VP at Pan-African Investment Bank'],

    social: {
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com'
    }
  },
  {
    name: 'Kwame Mensah',
    role: 'Head of Content & Research',
    bio: 'Award-winning financial journalist with deep expertise in African FinTech and mobile money ecosystems.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1b5408773-1763295371393.png",
    alt: 'African man in navy blue suit with glasses holding tablet in contemporary office setting',
    credentials: [
    'MA in Economics, University of Ghana',
    'Reuters Financial Journalism Award Winner',
    '10+ years covering African markets'],

    social: {
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com'
    }
  },
  {
    name: 'Zainab Hassan',
    role: 'Lead Financial Analyst',
    bio: 'Specializes in entrepreneurship and small business finance across East African markets with focus on women-led enterprises.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1c3f1aeb1-1763298919911.png",
    alt: 'Professional African woman in white blouse with hijab smiling warmly in bright office environment',
    credentials: [
    'CFA Charterholder',
    'MSc in Development Economics',
    'Advisor to 50+ African startups'],

    social: {
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com'
    }
  },
  {
    name: 'Thabo Ndlovu',
    role: 'Technology & Innovation Director',
    bio: 'Tech entrepreneur turned educator, bridging the gap between traditional finance and digital innovation in African markets.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_14a3645c0-1763296944878.png",
    alt: 'Young African man in casual grey sweater with laptop in modern co-working space',
    credentials: [
    'BSc Computer Science, University of Cape Town',
    'Founded 2 successful FinTech startups',
    'Speaker at Africa Tech Summit'],

    social: {
      linkedin: 'https://linkedin.com',
      twitter: 'https://twitter.com'
    }
  }];


  return (
    <section className={`py-16 lg:py-24 bg-surface ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Meet Our Expert Team
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Financial professionals with deep African market knowledge and a passion for empowering communities through education
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member, index) =>
          <TeamCard key={index} member={member} />
          )}
        </div>
      </div>
    </section>);

};

export default TeamSection;