'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface NewsletterSignupProps {
  className?: string;
}

const NewsletterSignup = ({ className = '' }: NewsletterSignupProps) => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email) {
      setError('Please enter your email address');
      return;
    }

    if (!email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }

    // Mock subscription
    setIsSubscribed(true);
    setEmail('');
    
    // Reset after 5 seconds
    setTimeout(() => {
      setIsSubscribed(false);
    }, 5000);
  };

  return (
    <section id="newsletter" className={`bg-gradient-to-br from-secondary via-secondary/95 to-secondary/90 py-16 lg:py-24 ${className}`}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 rounded-full mb-6">
          <Icon name="EnvelopeIcon" size={32} className="text-primary" />
        </div>

        {/* Heading */}
        <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
          Get Financial Wisdom Delivered Weekly
        </h2>
        
        <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
          Join 50,000+ readers receiving expert insights, practical tips, and exclusive content straight to your inbox. No spam, just value.
        </p>

        {/* Success Message */}
        {isSubscribed && (
          <div className="mb-6 p-4 bg-success/20 border border-success/30 rounded-lg">
            <div className="flex items-center justify-center gap-2 text-white">
              <Icon name="CheckCircleIcon" size={24} className="text-success" />
              <p className="font-semibold">Successfully subscribed! Check your email for confirmation.</p>
            </div>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="max-w-xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full px-6 py-4 bg-white text-foreground rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {error && (
                <p className="text-error text-sm mt-2 text-left">{error}</p>
              )}
            </div>
            
            <button
              type="submit"
              className="px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-smooth shadow-brand whitespace-nowrap"
            >
              Subscribe Now
            </button>
          </div>
        </form>

        {/* Benefits */}
        <div className="grid sm:grid-cols-3 gap-6 mt-12">
          <div className="flex flex-col items-center gap-2">
            <Icon name="BookOpenIcon" size={24} className="text-primary" />
            <p className="text-white/90 text-sm">Weekly Insights</p>
          </div>
          
          <div className="flex flex-col items-center gap-2">
            <Icon name="GiftIcon" size={24} className="text-accent" />
            <p className="text-white/90 text-sm">Exclusive Resources</p>
          </div>
          
          <div className="flex flex-col items-center gap-2">
            <Icon name="ShieldCheckIcon" size={24} className="text-success" />
            <p className="text-white/90 text-sm">No Spam Guarantee</p>
          </div>
        </div>

        {/* Social Proof */}
        <div className="mt-8 pt-8 border-t border-white/20">
          <p className="text-white/70 text-sm mb-4">Join readers from across Africa:</p>
          <div className="flex flex-wrap justify-center gap-4 text-white/60 text-sm">
            <span>🇳🇬 Nigeria</span>
            <span>🇰🇪 Kenya</span>
            <span>🇿🇦 South Africa</span>
            <span>🇬🇭 Ghana</span>
            <span>🇪🇬 Egypt</span>
            <span>🇹🇿 Tanzania</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterSignup;