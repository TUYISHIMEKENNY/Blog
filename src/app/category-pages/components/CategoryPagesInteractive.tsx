'use client';

import { useState, useEffect } from 'react';
import CategoryHero from './CategoryHero';
import FilterBar, { FilterState } from './FilterBar';
import ArticleCard from './ArticleCard';
import ExpertProfile from './ExpertProfile';
import NewsletterSignup from './NewsletterSignup';
import ProgressTracker from './ProgressTracker';
import InteractiveResources from './InteractiveResources';
import SuccessStories from './SuccessStories';

interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  alt: string;
  author: {
    name: string;
    avatar: string;
    avatarAlt: string;
  };
  readTime: string;
  difficulty: string;
  region: string;
  publishedDate: string;
  isTrending: boolean;
  category: string;
}

interface Expert {
  id: string;
  name: string;
  title: string;
  bio: string;
  avatar: string;
  avatarAlt: string;
  expertise: string[];
  articleCount: number;
}

interface Resource {
  id: string;
  title: string;
  description: string;
  icon: string;
  type: string;
  link: string;
}

interface Story {
  id: string;
  name: string;
  location: string;
  achievement: string;
  quote: string;
  image: string;
  alt: string;
  currency: string;
  amount: string;
}

interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  bgGradient: string;
  articles: Article[];
  experts: Expert[];
  resources: Resource[];
  stories: Story[];
}

const CategoryPagesInteractive = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('personal-finance');
  const [filteredArticles, setFilteredArticles] = useState<Article[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const categories: Category[] = [
  {
    id: 'personal-finance',
    name: 'Personal Finance',
    description: 'Master your money with practical budgeting strategies, savings tips, and financial planning guides tailored for African realities.',
    icon: 'BanknotesIcon',
    bgGradient: 'bg-gradient-to-br from-primary to-success',
    articles: [
    {
      id: '1',
      slug: 'emergency-fund-guide-africa',
      title: 'Building Your Emergency Fund: A Step-by-Step Guide for Africans',
      excerpt: 'Learn how to create a financial safety net that works with African income patterns and economic realities. Start with just ₦5,000 per month.',
      image: "https://images.unsplash.com/photo-1699075092783-8e58982bc3d8",
      alt: 'African woman counting money and writing in notebook at wooden desk with calculator',
      author: {
        name: 'Amara Okafor',
        avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1a0ea65bb-1763296441079.png",
        avatarAlt: 'Professional headshot of African woman with braided hair in blue blazer'
      },
      readTime: '8 min read',
      difficulty: 'beginner',
      region: 'West Africa',
      publishedDate: '15 Nov 2025',
      isTrending: true,
      category: 'personal-finance'
    },
    {
      id: '2',
      slug: 'budgeting-irregular-income',
      title: 'Budgeting with Irregular Income: Strategies for Freelancers and Entrepreneurs',
      excerpt: 'Navigate the challenges of unpredictable cash flow with proven budgeting methods designed for African entrepreneurs and gig workers.',
      image: "https://images.unsplash.com/photo-1651176118867-f4ac0b1d6da4",
      alt: 'Laptop showing financial charts and graphs with coffee cup on modern desk',
      author: {
        name: 'Kwame Mensah',
        avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1a204867b-1763291659906.png",
        avatarAlt: 'Professional headshot of African man in grey suit with short hair'
      },
      readTime: '10 min read',
      difficulty: 'intermediate',
      region: 'West Africa',
      publishedDate: '12 Nov 2025',
      isTrending: false,
      category: 'personal-finance'
    },
    {
      id: '3',
      slug: 'currency-devaluation-protection',
      title: 'Protecting Your Savings from Currency Devaluation',
      excerpt: 'Practical strategies to safeguard your hard-earned money against inflation and currency fluctuations in African economies.',
      image: "https://images.unsplash.com/photo-1543209731-e2584e7afea5",
      alt: 'Various African currency notes spread on table with magnifying glass',
      author: {
        name: 'Fatima Hassan',
        avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1a61ee391-1763293580442.png",
        avatarAlt: 'Professional headshot of African woman wearing hijab in professional attire'
      },
      readTime: '12 min read',
      difficulty: 'advanced',
      region: 'East Africa',
      publishedDate: '10 Nov 2025',
      isTrending: true,
      category: 'personal-finance'
    }],

    experts: [
    {
      id: '1',
      name: 'Amara Okafor',
      title: 'Personal Finance Coach & Author',
      bio: 'Certified financial planner with 10+ years helping Africans achieve financial independence through practical money management strategies.',
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1a0ea65bb-1763296441079.png",
      avatarAlt: 'Professional headshot of African woman with braided hair in blue blazer',
      expertise: ['Budgeting', 'Savings', 'Debt Management'],
      articleCount: 24
    }],

    resources: [
    {
      id: '1',
      title: 'Monthly Budget Calculator',
      description: 'Calculate your ideal budget allocation based on African income patterns and living costs.',
      icon: 'CalculatorIcon',
      type: 'calculator',
      link: '/blog-hub'
    },
    {
      id: '2',
      title: 'Emergency Fund Template',
      description: 'Downloadable spreadsheet to track your emergency fund progress with currency conversion.',
      icon: 'DocumentTextIcon',
      type: 'template',
      link: '/blog-hub'
    }],

    stories: [
    {
      id: '1',
      name: 'Chioma Adebayo',
      location: 'Lagos, Nigeria',
      achievement: 'Built ₦500,000 Emergency Fund',
      quote: 'Following the 50/30/20 rule adapted for my income helped me save consistently. In 18 months, I built a safety net that gave me peace of mind.',
      image: "https://images.unsplash.com/photo-1688509300132-ab08814c2a4d",
      alt: 'Smiling African woman in yellow dress holding smartphone outdoors',
      currency: '₦',
      amount: '500,000'
    }]

  },
  {
    id: 'entrepreneurship',
    name: 'Entrepreneurship',
    description: 'Start and grow your business with proven strategies, funding guides, and success stories from African entrepreneurs.',
    icon: 'BriefcaseIcon',
    bgGradient: 'bg-gradient-to-br from-accent to-earth-tan',
    articles: [
    {
      id: '4',
      slug: 'side-hustle-ideas-2025',
      title: '15 Profitable Side Hustles You Can Start in Africa with Less Than $100',
      excerpt: 'Discover low-capital business ideas that are thriving across Africa, from digital services to local product sales.',
      image: "https://images.unsplash.com/photo-1688699871748-484c1b6badfb",
      alt: 'African entrepreneur working on laptop in modern co-working space with plants',
      author: {
        name: 'Kwame Mensah',
        avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1a204867b-1763291659906.png",
        avatarAlt: 'Professional headshot of African man in grey suit with short hair'
      },
      readTime: '7 min read',
      difficulty: 'beginner',
      region: 'West Africa',
      publishedDate: '18 Nov 2025',
      isTrending: true,
      category: 'entrepreneurship'
    },
    {
      id: '5',
      slug: 'business-registration-guide',
      title: 'Complete Guide to Registering Your Business in Africa',
      excerpt: 'Step-by-step process for business registration across major African countries, including costs and timelines.',
      image: "https://images.unsplash.com/photo-1500831850490-02aa18c22212",
      alt: 'Business documents and laptop on desk with coffee cup and pen',
      author: {
        name: 'Thandiwe Nkosi',
        avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1f93baaeb-1763295990115.png",
        avatarAlt: 'Professional headshot of African woman with natural hair in white blouse'
      },
      readTime: '15 min read',
      difficulty: 'intermediate',
      region: 'Southern Africa',
      publishedDate: '16 Nov 2025',
      isTrending: false,
      category: 'entrepreneurship'
    }],

    experts: [
    {
      id: '2',
      name: 'Kwame Mensah',
      title: 'Serial Entrepreneur & Business Consultant',
      bio: 'Founded 3 successful businesses across West Africa. Now helping aspiring entrepreneurs navigate the startup journey.',
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1a204867b-1763291659906.png",
      avatarAlt: 'Professional headshot of African man in grey suit with short hair',
      expertise: ['Startup Strategy', 'Business Planning', 'Funding'],
      articleCount: 18
    }],

    resources: [
    {
      id: '3',
      title: 'Business Plan Framework',
      description: 'Comprehensive template for creating investor-ready business plans for African markets.',
      icon: 'DocumentChartBarIcon',
      type: 'framework',
      link: '/blog-hub'
    }],

    stories: [
    {
      id: '2',
      name: 'Ibrahim Kamara',
      location: 'Accra, Ghana',
      achievement: 'Grew Side Hustle to Full-Time Business',
      quote: 'Started with online tutoring while working full-time. Within 2 years, my side hustle generated enough income to quit my job and scale up.',
      image: "https://img.rocket.new/generatedImages/rocket_gen_img_1f44f4439-1763293731587.png",
      alt: 'African man in casual shirt smiling while working on laptop in bright office',
      currency: '₵',
      amount: '15,000'
    }]

  },
  {
    id: 'mobile-money',
    name: 'Mobile Money & FinTech',
    description: 'Navigate the digital finance revolution with guides on mobile money, digital wallets, and emerging FinTech opportunities.',
    icon: 'DevicePhoneMobileIcon',
    bgGradient: 'bg-gradient-to-br from-trust to-primary',
    articles: [
    {
      id: '6',
      slug: 'mobile-money-scams-protection',
      title: 'How to Spot and Avoid Mobile Money Scams in 2025',
      excerpt: 'Protect yourself from the latest mobile money fraud tactics with these essential security tips and red flags to watch for.',
      image: "https://images.unsplash.com/photo-1726066012751-2adfb5485977",
      alt: 'African person holding smartphone showing mobile banking app with security lock icon',
      author: {
        name: 'Fatima Hassan',
        avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1a61ee391-1763293580442.png",
        avatarAlt: 'Professional headshot of African woman wearing hijab in professional attire'
      },
      readTime: '6 min read',
      difficulty: 'beginner',
      region: 'East Africa',
      publishedDate: '20 Nov 2025',
      isTrending: true,
      category: 'mobile-money'
    },
    {
      id: '7',
      slug: 'digital-wallet-comparison',
      title: 'Comparing Africa\'s Top Digital Wallets: Which One is Right for You?',
      excerpt: 'In-depth analysis of M-Pesa, Airtel Money, MTN Mobile Money, and other leading platforms across Africa.',
      image: "https://images.unsplash.com/photo-1669311647464-b9e5af8780ce",
      alt: 'Multiple smartphones displaying different mobile money apps on wooden table',
      author: {
        name: 'David Omondi',
        avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_17b502726-1763293415212.png",
        avatarAlt: 'Professional headshot of African man with glasses in navy blazer'
      },
      readTime: '11 min read',
      difficulty: 'intermediate',
      region: 'East Africa',
      publishedDate: '17 Nov 2025',
      isTrending: false,
      category: 'mobile-money'
    }],

    experts: [
    {
      id: '3',
      name: 'Fatima Hassan',
      title: 'FinTech Security Specialist',
      bio: 'Cybersecurity expert focused on protecting African mobile money users from fraud and digital threats.',
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1a61ee391-1763293580442.png",
      avatarAlt: 'Professional headshot of African woman wearing hijab in professional attire',
      expertise: ['Mobile Security', 'Fraud Prevention', 'Digital Payments'],
      articleCount: 16
    }],

    resources: [
    {
      id: '4',
      title: 'Mobile Money Security Checklist',
      description: 'Essential security practices to protect your mobile money accounts from unauthorized access.',
      icon: 'ShieldCheckIcon',
      type: 'guide',
      link: '/blog-hub'
    }],

    stories: [
    {
      id: '3',
      name: 'Grace Mwangi',
      location: 'Nairobi, Kenya',
      achievement: 'Recovered from Scam Attempt',
      quote: 'Thanks to the security tips I learned, I recognized a phishing attempt and avoided losing KSh 50,000. Knowledge is truly power.',
      image: "https://images.unsplash.com/photo-1710213945543-a834980e2f2a",
      alt: 'African woman in red blazer smiling confidently with arms crossed',
      currency: 'KSh',
      amount: '50,000'
    }]

  },
  {
    id: 'investing',
    name: 'Investing & Wealth Building',
    description: 'Build long-term wealth with investment strategies, stock market guides, and real estate opportunities across Africa.',
    icon: 'ChartBarIcon',
    bgGradient: 'bg-gradient-to-br from-success to-primary',
    articles: [
    {
      id: '8',
      slug: 'stock-market-beginners-africa',
      title: 'Stock Market Investing for Beginners: African Edition',
      excerpt: 'Your complete guide to getting started with stock market investing on African exchanges, from NSE to JSE.',
      image: "https://images.unsplash.com/photo-1639917714192-557a6143f788",
      alt: 'Stock market charts and graphs displayed on computer screens in trading office',
      author: {
        name: 'Thandiwe Nkosi',
        avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1f93baaeb-1763295990115.png",
        avatarAlt: 'Professional headshot of African woman with natural hair in white blouse'
      },
      readTime: '14 min read',
      difficulty: 'beginner',
      region: 'Southern Africa',
      publishedDate: '19 Nov 2025',
      isTrending: true,
      category: 'investing'
    },
    {
      id: '9',
      slug: 'real-estate-investment-guide',
      title: 'Real Estate Investment Opportunities in Growing African Cities',
      excerpt: 'Explore profitable real estate markets across Africa and learn how to start investing with limited capital.',
      image: "https://images.unsplash.com/photo-1592076916799-fedbcb53ae55",
      alt: 'Modern residential buildings and apartments in African city skyline',
      author: {
        name: 'Chidi Okonkwo',
        avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_11547f9bc-1763292237399.png",
        avatarAlt: 'Professional headshot of African man in dark suit with short beard'
      },
      readTime: '13 min read',
      difficulty: 'advanced',
      region: 'West Africa',
      publishedDate: '14 Nov 2025',
      isTrending: false,
      category: 'investing'
    }],

    experts: [
    {
      id: '4',
      name: 'Thandiwe Nkosi',
      title: 'Investment Advisor & Wealth Coach',
      bio: 'Helping Africans build generational wealth through smart investment strategies and financial education.',
      avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1f93baaeb-1763295990115.png",
      avatarAlt: 'Professional headshot of African woman with natural hair in white blouse',
      expertise: ['Stock Market', 'Portfolio Management', 'Wealth Building'],
      articleCount: 21
    }],

    resources: [
    {
      id: '5',
      title: 'Investment Portfolio Calculator',
      description: 'Calculate potential returns and diversification strategies for African investment portfolios.',
      icon: 'CalculatorIcon',
      type: 'calculator',
      link: '/blog-hub'
    }],

    stories: [
    {
      id: '4',
      name: 'Mandla Dlamini',
      location: 'Johannesburg, South Africa',
      achievement: 'Built R250,000 Investment Portfolio',
      quote: 'Started with just R1,000 monthly investments. Five years later, my diversified portfolio has grown significantly through consistent contributions.',
      image: "https://img.rocket.new/generatedImages/rocket_gen_img_129b7caed-1763301866732.png",
      alt: 'African man in business casual attire reviewing financial documents with smile',
      currency: 'R',
      amount: '250,000'
    }]

  }];


  const currentCategory = categories.find((cat) => cat.id === selectedCategory) || categories[0];

  useEffect(() => {
    setFilteredArticles(currentCategory.articles);
  }, [selectedCategory, currentCategory.articles]);

  const handleFilterChange = (filters: FilterState) => {
    let filtered = [...currentCategory.articles];

    if (filters.difficulty !== 'all') {
      filtered = filtered.filter((article) => article.difficulty === filters.difficulty);
    }

    if (filters.readingTime !== 'all') {
      filtered = filtered.filter((article) => {
        const minutes = parseInt(article.readTime);
        if (filters.readingTime === 'quick') return minutes < 5;
        if (filters.readingTime === 'medium') return minutes >= 5 && minutes <= 10;
        if (filters.readingTime === 'long') return minutes > 10;
        return true;
      });
    }

    if (filters.region !== 'all') {
      filtered = filtered.filter((article) => {
        const regionMap: {[key: string]: string;} = {
          'west': 'West Africa',
          'east': 'East Africa',
          'south': 'Southern Africa',
          'north': 'North Africa'
        };
        return article.region === regionMap[filters.region];
      });
    }

    if (filters.sortBy === 'popular') {
      filtered.sort((a, b) => (b.isTrending ? 1 : 0) - (a.isTrending ? 1 : 0));
    } else if (filters.sortBy === 'trending') {
      filtered = filtered.filter((article) => article.isTrending);
    }

    setFilteredArticles(filtered);
  };

  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-background pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="animate-pulse space-y-8">
            <div className="h-64 bg-muted rounded-2xl" />
            <div className="h-20 bg-muted rounded-xl" />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) =>
              <div key={i} className="h-96 bg-muted rounded-xl" />
              )}
            </div>
          </div>
        </div>
      </div>);

  }

  return (
    <div className="min-h-screen bg-background pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Selector */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <h2 className="text-sm font-semibold text-text-secondary uppercase tracking-wide">
              Browse Categories
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {categories.map((category) =>
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-lg font-medium transition-smooth flex items-center gap-2 ${
              selectedCategory === category.id ?
              'bg-primary text-primary-foreground shadow-brand' :
              'bg-surface text-text-secondary hover:bg-muted border border-border'}`
              }>

                {category.name}
              </button>
            )}
          </div>
        </div>

        {/* Category Hero */}
        <CategoryHero
          title={currentCategory.name}
          description={currentCategory.description}
          icon={currentCategory.icon}
          articleCount={currentCategory.articles.length}
          bgGradient={currentCategory.bgGradient} />


        {/* Filter Bar */}
        <FilterBar onFilterChange={handleFilterChange} />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Articles Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">
                Latest Articles
              </h2>
              <span className="text-sm text-text-secondary">
                {filteredArticles.length} {filteredArticles.length === 1 ? 'article' : 'articles'}
              </span>
            </div>

            {filteredArticles.length > 0 ?
            <div className="grid grid-cols-1 gap-6">
                {filteredArticles.map((article) =>
              <ArticleCard key={article.id} {...article} />
              )}
              </div> :

            <div className="text-center py-12 bg-surface border border-border rounded-xl">
                <p className="text-text-secondary">
                  No articles match your current filters. Try adjusting your selection.
                </p>
              </div>
            }
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Progress Tracker */}
            <ProgressTracker
              categoryId={currentCategory.id}
              categoryName={currentCategory.name}
              totalArticles={currentCategory.articles.length} />


            {/* Expert Profiles */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-foreground">Category Experts</h3>
              {currentCategory.experts.map((expert) =>
              <ExpertProfile key={expert.id} {...expert} />
              )}
            </div>

            {/* Interactive Resources */}
            <InteractiveResources resources={currentCategory.resources} />

            {/* Success Stories */}
            <SuccessStories stories={currentCategory.stories} />

            {/* Newsletter Signup */}
            <NewsletterSignup categoryName={currentCategory.name} />
          </div>
        </div>
      </div>
    </div>);

};

export default CategoryPagesInteractive;