import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface ContactHeroProps {
  className?: string;
}

const ContactHero: React.FC<ContactHeroProps> = ({ className = '' }) => {
  return (
    <section className={`bg-gradient-to-br from-primary/10 via-background to-accent/5 py-16 lg:py-24 ${className}`}>
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
            <Icon name="ChatBubbleLeftRightIcon" size={32} className="text-primary" />
          </div>
          
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Let's Build Together
          </h1>
          
          <p className="text-lg lg:text-xl text-text-secondary mb-8 leading-relaxed">
            Whether you have a question, want to share your success story, or collaborate with us, we're here to listen. Join our community of African financial innovators.
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-text-secondary">
            <div className="flex items-center gap-2">
              <Icon name="ClockIcon" size={20} className="text-primary" />
              <span>Response within 24 hours</span>
            </div>
            <div className="flex items-center gap-2">
              <Icon name="UserGroupIcon" size={20} className="text-primary" />
              <span>10,000+ Community Members</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;