'use client';

import { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface NewsletterSignupProps {
  categoryName: string;
}

const NewsletterSignup = ({ categoryName }: NewsletterSignupProps) => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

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
    <div className="bg-gradient-to-br from-primary to-primary/80 rounded-2xl p-8 text-white">
      <div className="flex items-start gap-4 mb-6">
        <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center flex-shrink-0">
          <Icon name="EnvelopeIcon" size={24} className="text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-bold mb-2">
            Get {categoryName} Updates
          </h3>
          <p className="text-white/90">
            Subscribe to receive the latest articles, guides, and insights directly in your inbox.
          </p>
        </div>
      </div>

      {isSubmitted ? (
        <div className="flex items-center gap-3 p-4 bg-white/20 backdrop-blur-sm rounded-lg">
          <Icon name="CheckCircleIcon" size={24} variant="solid" className="text-white" />
          <p className="font-medium">Thank you for subscribing! Check your email to confirm.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            required
            className="flex-1 px-4 py-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-white text-primary font-semibold rounded-lg hover:bg-white/90 transition-smooth flex items-center justify-center gap-2 whitespace-nowrap"
          >
            Subscribe Now
            <Icon name="ArrowRightIcon" size={20} />
          </button>
        </form>
      )}

      <p className="text-xs text-white/70 mt-4">
        We respect your privacy. Unsubscribe at any time.
      </p>
    </div>
  );
};

export default NewsletterSignup;