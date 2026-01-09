import AppImage from '@/components/ui/AppImage';

interface HeroSectionProps {
  className?: string;
}

const HeroSection = ({ className = '' }: HeroSectionProps) => {
  return (
    <section className={`relative bg-gradient-to-br from-primary/10 via-background to-accent/5 py-20 lg:py-32 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-primary/10 rounded-full">
              <span className="text-sm font-semibold text-primary">Our Mission</span>
            </div>
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground leading-tight">
              Empowering Africa's Financial Future
            </h1>
            <p className="text-lg lg:text-xl text-text-secondary leading-relaxed">
              We're bridging traditional African community values of mutual support with contemporary digital finance opportunities. It's not just about money management—it's about creating pathways to prosperity that respect cultural contexts while embracing innovation.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary">5M+</span>
                </div>
                <div>
                  <p className="text-sm text-text-secondary">Monthly Readers</p>
                  <p className="text-xs text-text-secondary">Across Africa</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-accent">50+</span>
                </div>
                <div>
                  <p className="text-sm text-text-secondary">Expert Contributors</p>
                  <p className="text-xs text-text-secondary">Financial Professionals</p>
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-brand-lg">
              <AppImage
                src="https://images.unsplash.com/photo-1719978184147-c5bf6b82c6e1"
                alt="Diverse group of African professionals collaborating around laptop in modern office space with natural lighting"
                className="w-full h-[400px] lg:h-[500px] object-cover" />

            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent rounded-2xl opacity-20 blur-2xl"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary rounded-2xl opacity-20 blur-2xl"></div>
          </div>
        </div>
      </div>
    </section>);

};

export default HeroSection;