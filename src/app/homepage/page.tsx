import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import HeroSection from './components/HeroSection';
import FeaturedContent from './components/FeaturedContent';
import CategoryQuickAccess from './components/CategoryQuickAccess';
import SuccessStories from './components/SuccessStories';
import TrendingTopics from './components/TrendingTopics';
import NewsletterSignup from './components/NewsletterSignup';
import Footer from './components/Footer';

export const metadata: Metadata = {
  title: 'Homepage - MoneyWay Africa',
  description: 'Transform complex financial concepts into accessible, actionable content. African solutions for African challenges—empowering your journey to financial prosperity through expert guides, success stories, and community-driven insights.',
};

export default function Homepage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-16">
        <HeroSection />
        <FeaturedContent />
        <CategoryQuickAccess />
        <SuccessStories />
        <TrendingTopics />
        <NewsletterSignup />
      </main>
      
      <Footer />
    </div>
  );
}