'use client';

import { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

export default function NewsletterCTA() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isHydrated || !email.trim()) return;

    setIsSubscribed(true);
    setEmail('');
    
    setTimeout(() => {
      setIsSubscribed(false);
    }, 5000);
  };

  return (
    <div className="bg-primary py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center">
          <div className="w-16 h-16 bg-primary-foreground/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="EnvelopeIcon" size={32} className="text-primary-foreground" />
          </div>

          <h2 className="text-2xl lg:text-3xl font-bold text-primary-foreground mb-3">
            Never Miss a Financial Tip
          </h2>

          <p className="text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Join 50,000+ Africans building wealth through smart financial decisions. Get weekly insights, exclusive resources, and expert advice delivered to your inbox.
          </p>

          {isSubscribed ? (
            <div className="bg-primary-foreground/10 border border-primary-foreground/20 rounded-lg p-4 max-w-md mx-auto">
              <div className="flex items-center justify-center gap-2 text-primary-foreground">
                <Icon name="CheckCircleIcon" size={24} />
                <span className="font-semibold">Successfully subscribed!</span>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-3 bg-primary-foreground text-foreground rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-foreground/50"
                  required
                  disabled={!isHydrated}
                />
                <button
                  type="submit"
                  disabled={!isHydrated}
                  className="px-6 py-3 bg-accent text-accent-foreground font-semibold rounded-lg hover:bg-accent/90 transition-smooth whitespace-nowrap disabled:opacity-50"
                >
                  Subscribe
                </button>
              </div>
              <p className="text-xs text-primary-foreground/70 mt-3">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}