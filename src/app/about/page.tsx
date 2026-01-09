import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import HeroSection from './components/HeroSection';
import MissionSection from './components/MissionSection';
import TimelineSection from './components/TimelineSection';
import TeamSection from './components/TeamSection';
import LandscapeSection from './components/LandscapeSection';
import PartnershipsSection from './components/PartnershipsSection';
import TestimonialsSection from './components/TestimonialsSection';
import CTASection from './components/CTASection';
import FooterSection from './components/FooterSection';

export const metadata: Metadata = {
  title: 'About Us - MoneyWay Africa',
  description: 'Learn about MoneyWay Africa\'s mission to empower financial futures across the continent through culturally-relevant education, expert insights, and community support.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        <HeroSection />
        <MissionSection />
        <TimelineSection />
        <TeamSection />
        <LandscapeSection />
        <PartnershipsSection />
        <TestimonialsSection />
        <CTASection />
      </main>

      <FooterSection />
    </div>
  );
}