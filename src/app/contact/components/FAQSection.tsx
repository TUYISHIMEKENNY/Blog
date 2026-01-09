'use client';

import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';

interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

interface FAQSectionProps {
  className?: string;
}

const FAQSection: React.FC<FAQSectionProps> = ({ className = '' }) => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [openFAQ, setOpenFAQ] = useState<string | null>(null);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const faqs: FAQ[] = [
    {
      id: '1',
      question: 'How can I submit my success story?',
      answer: 'We love celebrating our community\'s achievements! You can submit your success story by selecting "Share Your Success Story" in the contact form category above, or email us directly at stories@moneywayafrica.com with your story, photos, and how MoneyWay Africa helped you achieve your financial goals.',
      category: 'Community'
    },
    {
      id: '2',
      question: 'Do you accept guest posts or content contributions?',
      answer: 'Yes! We welcome quality content from financial experts, entrepreneurs, and community members. Select "Content Submission" in the contact form and include your topic idea, writing samples, and relevant expertise. Our editorial team reviews all submissions within 5-7 business days.',
      category: 'Content'
    },
    {
      id: '3',
      question: 'How can I advertise or partner with MoneyWay Africa?',
      answer: 'We offer various partnership opportunities including sponsored content, display advertising, and collaborative campaigns. Choose "Partnership & Advertising" in the contact form or email partnerships@moneywayafrica.com. We\'ll send you our media kit and discuss custom solutions for your brand.',
      category: 'Business'
    },
    {
      id: '4',
      question: 'Can I ask financial questions to your experts?',
      answer: 'Absolutely! Select "Ask an Expert" in the contact form with your specific question. Our team of financial advisors responds to selected questions, which may be featured anonymously in our Q&A section to help the broader community. For personalized advice, we also offer consultation services.',
      category: 'Support'
    },
    {
      id: '5',
      question: 'How do I report technical issues with the website?',
      answer: 'We appreciate your help in improving our platform! Select "Technical Support" in the contact form and describe the issue, including your device type, browser, and steps to reproduce the problem. Our technical team prioritizes bug reports and typically responds within 12 hours.',
      category: 'Support'
    },
    {
      id: '6',
      question: 'What is your content verification process?',
      answer: 'All content on MoneyWay Africa undergoes rigorous fact-checking by our editorial team with expertise in African financial markets. We cite credible sources, consult with local financial experts, and update articles regularly to ensure accuracy. If you spot an error, please contact us immediately.',
      category: 'Content'
    },
    {
      id: '7',
      question: 'Do you offer workshops or speaking engagements?',
      answer: 'Yes! Our team conducts financial literacy workshops, webinars, and speaking engagements across Africa. We cover topics like mobile money security, entrepreneurship, investment basics, and more. Contact us with your event details, audience size, and preferred topics for availability and pricing.',
      category: 'Business'
    },
    {
      id: '8',
      question: 'How can I stay updated with new content?',
      answer: 'Subscribe to our newsletter for weekly financial tips, latest articles, and exclusive resources. Follow us on social media (links in footer) for daily insights. You can also bookmark your favorite categories and enable browser notifications for new posts in topics that interest you.',
      category: 'Community'
    }
  ];

  const toggleFAQ = (id: string) => {
    if (!isHydrated) return;
    setOpenFAQ(openFAQ === id ? null : id);
  };

  if (!isHydrated) {
    return (
      <section className={`py-16 lg:py-20 bg-background ${className}`}>
        <div className="max-w-4xl mx-auto px-4 lg:px-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-muted rounded w-1/2 mx-auto"></div>
            <div className="h-4 bg-muted rounded w-3/4 mx-auto"></div>
            <div className="space-y-3 mt-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-16 bg-muted rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`py-16 lg:py-20 bg-background ${className}`}>
      <div className="max-w-4xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Quick answers to common questions about our platform, content, and community
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="bg-card border border-border rounded-xl overflow-hidden transition-smooth hover:shadow-brand"
            >
              <button
                onClick={() => toggleFAQ(faq.id)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-muted/50 transition-smooth"
              >
                <div className="flex-1 pr-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded">
                      {faq.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {faq.question}
                  </h3>
                </div>
                <Icon
                  name="ChevronDownIcon"
                  size={24}
                  className={`text-text-secondary flex-shrink-0 transition-transform ${
                    openFAQ === faq.id ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openFAQ === faq.id && (
                <div className="px-6 pb-5 pt-2">
                  <p className="text-text-secondary leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 bg-primary/5 border border-primary/20 rounded-xl p-6 lg:p-8 text-center">
          <Icon name="QuestionMarkCircleIcon" size={40} className="text-primary mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-foreground mb-2">
            Still Have Questions?
          </h3>
          <p className="text-text-secondary mb-4">
            Can't find what you're looking for? Our team is here to help.
          </p>
          <a
            href="#contact-form"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-smooth shadow-brand"
          >
            <Icon name="ChatBubbleLeftRightIcon" size={20} />
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;