'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

const NewsletterCTA = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return (
      <section className="bg-gradient-to-br from-primary to-primary/80 rounded-lg p-8 text-center">
        <div className="max-w-2xl mx-auto">
          <Icon name="EnvelopeIcon" size={48} className="text-primary-foreground mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-primary-foreground mb-3">
            Never Miss a Financial Insight
          </h2>
          <p className="text-primary-foreground/90 mb-6">
            Join 50,000+ Africans receiving weekly financial tips, success stories, and exclusive guides.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
              disabled
            />
            <button className="px-6 py-3 bg-accent text-accent-foreground font-semibold rounded-lg" disabled>
              Subscribe
            </button>
          </div>
        </div>
      </section>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setTimeout(() => {
        setEmail('');
        setIsSubmitted(false);
      }, 3000);
    }
  };

  return (
    <section className="bg-gradient-to-br from-primary to-primary/80 rounded-lg p-8 text-center">
      <div className="max-w-2xl mx-auto">
        <Icon name="EnvelopeIcon" size={48} className="text-primary-foreground mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-primary-foreground mb-3">
          Never Miss a Financial Insight
        </h2>
        <p className="text-primary-foreground/90 mb-6">
          Join 50,000+ Africans receiving weekly financial tips, success stories, and exclusive guides.
        </p>

        {isSubmitted ? (
          <div className="flex items-center justify-center gap-2 text-primary-foreground">
            <Icon name="CheckCircleIcon" size={24} variant="solid" />
            <span className="font-semibold">Thank you for subscribing!</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 px-4 py-3 rounded-lg text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-smooth shadow-brand"
            >
              Subscribe
            </button>
          </form>
        )}

        <p className="text-xs text-primary-foreground/70 mt-4">
          No spam. Unsubscribe anytime. Your data is protected.
        </p>
      </div>
    </section>
  );
};

export default NewsletterCTA;