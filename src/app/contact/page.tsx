import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import ContactHero from './components/ContactHero';
import ContactMethods from './components/ContactMethods';
import ContactFormSection from './components/ContactFormSection';
import FAQSection from './components/FAQSection';
import ContentSubmissionGuidelines from './components/ContentSubmissionGuidlines';
import AdvertiserInfo from './components/AdvertiserInfo';
import OfficeLocation from './components/OfficeLocation';
import LiveChatWidget from './components/LiveChatWidget';
import Footer from './components/Footer';

export const metadata: Metadata = {
  title: 'Contact Us - MoneyWay Africa',
  description: 'Get in touch with MoneyWay Africa for inquiries, content submissions, partnerships, or support. Multiple contact methods available with 24-hour response time.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        <ContactHero />
        <ContactMethods />
        <div id="contact-form">
          <ContactFormSection />
        </div>
        <FAQSection />
        <ContentSubmissionGuidelines />
        <AdvertiserInfo />
        <div id="office-location">
          <OfficeLocation />
        </div>
      </main>

      <LiveChatWidget />
      <Footer />
    </div>
  );
}