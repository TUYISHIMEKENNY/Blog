import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

interface Testimonial {
  name: string;
  role: string;
  company: string;
  content: string;
  image: string;
  alt: string;
  rating: number;
}

interface TestimonialsSectionProps {
  className?: string;
}

const TestimonialsSection = ({ className = '' }: TestimonialsSectionProps) => {
  const testimonials: Testimonial[] = [
  {
    name: 'Dr. Chioma Adeyemi',
    role: 'Financial Economist',
    company: 'Central Bank of Nigeria',
    content: 'MoneyWay Africa provides the most comprehensive and culturally-relevant financial education content I\'ve seen. Their understanding of African markets is unmatched.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_17c736752-1763300698503.png",
    alt: 'Professional African woman economist in navy blazer with glasses smiling in office',
    rating: 5
  },
  {
    name: 'James Mwangi',
    role: 'CEO',
    company: 'East Africa FinTech Hub',
    content: 'The team at MoneyWay Africa truly understands the mobile money ecosystem. Their insights have been invaluable for our financial literacy programs.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_10d17e2d1-1763293910418.png",
    alt: 'African business executive in grey suit with confident smile in modern office',
    rating: 5
  },
  {
    name: 'Fatima Diallo',
    role: 'Founder',
    company: 'Women in Finance Africa',
    content: 'MoneyWay Africa is bridging critical gaps in financial education for African women entrepreneurs. Their content is practical, accessible, and empowering.',
    image: "https://images.unsplash.com/photo-1550833980-21742bcf7658",
    alt: 'African woman entrepreneur in colorful traditional attire with warm smile',
    rating: 5
  }];


  return (
    <section className={`py-16 lg:py-24 bg-background ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Trusted by African Financial Leaders
          </h2>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            Hear from experts and organizations who rely on MoneyWay Africa for financial insights
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) =>
          <div
            key={index}
            className="bg-card border border-border rounded-xl p-6 hover:shadow-brand-lg transition-smooth">

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) =>
              <Icon key={i} name="StarIcon" size={20} className="text-accent" variant="solid" />
              )}
              </div>

              {/* Content */}
              <p className="text-text-secondary leading-relaxed mb-6 italic">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                  <AppImage
                  src={testimonial.image}
                  alt={testimonial.alt}
                  className="w-full h-full object-cover" />

                </div>
                <div>
                  <p className="font-bold text-foreground text-sm">{testimonial.name}</p>
                  <p className="text-xs text-text-secondary">{testimonial.role}</p>
                  <p className="text-xs text-primary font-semibold">{testimonial.company}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Trust Badges */}
        <div className="mt-12 pt-12 border-t border-border">
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <div className="text-center">
              <p className="text-sm font-semibold text-text-secondary">Regulatory Compliance</p>
              <p className="text-xs text-text-secondary mt-1">SEC Registered</p>
            </div>
            <div className="w-px h-12 bg-border"></div>
            <div className="text-center">
              <p className="text-sm font-semibold text-text-secondary">Data Security</p>
              <p className="text-xs text-text-secondary mt-1">ISO 27001 Certified</p>
            </div>
            <div className="w-px h-12 bg-border"></div>
            <div className="text-center">
              <p className="text-sm font-semibold text-text-secondary">Editorial Standards</p>
              <p className="text-xs text-text-secondary mt-1">Fact-Checked Content</p>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default TestimonialsSection;