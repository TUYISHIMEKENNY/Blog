import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

interface CTASectionProps {
  className?: string;
}

const CTASection = ({ className = '' }: CTASectionProps) => {
  return (
    <section className={`py-16 lg:py-24 bg-gradient-to-br from-primary via-primary/90 to-accent ${className}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-white mb-6">
          Join Africa's Financial Education Movement
        </h2>
        <p className="text-lg lg:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          Start your journey to financial empowerment today. Access expert insights, practical guides, and a supportive community.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            href="/blog-hub"
            className="w-full sm:w-auto px-8 py-4 bg-white text-primary font-bold rounded-lg hover:bg-gray-50 transition-smooth shadow-brand-lg flex items-center justify-center gap-2"
          >
            <span>Explore Our Content</span>
            <Icon name="ArrowRightIcon" size={20} />
          </Link>
          <Link
            href="/contact"
            className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition-smooth flex items-center justify-center gap-2"
          >
            <span>Get in Touch</span>
            <Icon name="EnvelopeIcon" size={20} />
          </Link>
        </div>

        <div className="mt-12 pt-12 border-t border-white/20">
          <p className="text-white/80 mb-4">Join over 5 million readers across Africa</p>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="flex items-center gap-2">
              <Icon name="CheckCircleIcon" size={20} className="text-white" variant="solid" />
              <span className="text-white text-sm">Free Access</span>
            </div>
            <div className="flex items-center gap-2">
              <Icon name="CheckCircleIcon" size={20} className="text-white" variant="solid" />
              <span className="text-white text-sm">Expert Insights</span>
            </div>
            <div className="flex items-center gap-2">
              <Icon name="CheckCircleIcon" size={20} className="text-white" variant="solid" />
              <span className="text-white text-sm">Community Support</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;