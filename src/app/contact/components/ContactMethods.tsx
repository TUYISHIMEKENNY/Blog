import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface ContactMethod {
  id: string;
  icon: string;
  title: string;
  description: string;
  action: string;
  link: string;
  available: boolean;
}

interface ContactMethodsProps {
  className?: string;
}

const ContactMethods: React.FC<ContactMethodsProps> = ({ className = '' }) => {
  const contactMethods: ContactMethod[] = [
    {
      id: '1',
      icon: 'EnvelopeIcon',
      title: 'Email Us',
      description: 'Send us a detailed message and we\'ll respond within 24 hours',
      action: 'hello@moneywayafrica.com',
      link: 'mailto:hello@moneywayafrica.com',
      available: true
    },
    {
      id: '2',
      icon: 'ChatBubbleLeftEllipsisIcon',
      title: 'Live Chat',
      description: 'Chat with our team in real-time during office hours',
      action: 'Start Chat',
      link: '#live-chat',
      available: true
    },
    {
      id: '3',
      icon: 'PhoneIcon',
      title: 'Call Us',
      description: 'Speak directly with our team for urgent inquiries',
      action: '+234 800 123 4567',
      link: 'tel:+2348001234567',
      available: true
    },
    {
      id: '4',
      icon: 'MapPinIcon',
      title: 'Visit Us',
      description: 'Meet us at our office in Lagos, Nigeria',
      action: 'View Location',
      link: '#office-location',
      available: true
    }
  ];

  return (
    <section className={`py-16 lg:py-20 bg-background ${className}`}>
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Choose Your Preferred Contact Method
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            We're available through multiple channels to ensure you can reach us in the way that works best for you
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactMethods.map((method) => (
            <a
              key={method.id}
              href={method.link}
              className="group bg-card border border-border rounded-xl p-6 hover:border-primary hover:shadow-brand-lg transition-smooth"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-smooth">
                  <Icon name={method.icon as any} size={28} className="text-primary" />
                </div>
                
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {method.title}
                </h3>
                
                <p className="text-sm text-text-secondary mb-4 leading-relaxed">
                  {method.description}
                </p>
                
                <span className="text-sm font-medium text-primary group-hover:underline">
                  {method.action}
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-12 bg-muted rounded-xl p-6 lg:p-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4">
            <div className="flex-shrink-0">
              <Icon name="ClockIcon" size={32} className="text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Office Hours & Response Times
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-text-secondary">
                <div>
                  <p className="font-medium text-foreground mb-1">Live Chat & Phone</p>
                  <p>Monday - Friday: 9:00 AM - 6:00 PM WAT</p>
                  <p>Saturday: 10:00 AM - 2:00 PM WAT</p>
                </div>
                <div>
                  <p className="font-medium text-foreground mb-1">Email Support</p>
                  <p>24/7 submission available</p>
                  <p>Response within 24 hours</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactMethods;