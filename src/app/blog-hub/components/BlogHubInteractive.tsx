'use client';

import { useState, useEffect } from 'react';
import SearchBar from './SearchBar';
import CategoryFilter from './CategoryFilter';
import FilterControls from './FilterControls';
import ArticleCard from './ArticleCard';
import TrendingSection from './TrendingSection';
import NewsletterCTA from './NewsletterCTA';

interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
}

interface Article {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  alt: string;
  category: string;
  author: string;
  authorImage: string;
  authorAlt: string;
  readTime: number;
  publishDate: string;
  views: number;
  difficulty: string;
  isBookmarked: boolean;
  isTrending: boolean;
}

interface TrendingArticle {
  id: string;
  title: string;
  image: string;
  alt: string;
  category: string;
  readTime: number;
  views: number;
}

const BlogHubInteractive = () => {
  const [isHydrated, setIsHydrated] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [readingTimeFilter, setReadingTimeFilter] = useState('all');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [sortBy, setSortBy] = useState('latest');
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  const categories: Category[] = [
  { id: 'budgeting', name: 'Budgeting & Saving', icon: 'BanknotesIcon', count: 45 },
  { id: 'investing', name: 'Investing', icon: 'ChartBarIcon', count: 38 },
  { id: 'entrepreneurship', name: 'Entrepreneurship', icon: 'BriefcaseIcon', count: 52 },
  { id: 'fintech', name: 'FinTech & Mobile Money', icon: 'DevicePhoneMobileIcon', count: 31 },
  { id: 'debt', name: 'Debt Management', icon: 'CreditCardIcon', count: 27 },
  { id: 'insurance', name: 'Insurance', icon: 'ShieldCheckIcon', count: 19 }];


  const mockArticles: Article[] = [
  {
    id: '1',
    title: 'How to Build an Emergency Fund in Nigeria: A Step-by-Step Guide',
    excerpt: 'Learn practical strategies to save for emergencies even with irregular income. Discover how to start with as little as ₦5,000 and build financial security.',
    image: "https://images.unsplash.com/photo-1624132156988-568bce99cadb",
    alt: 'Young African woman counting Nigerian naira banknotes at wooden desk with calculator and notebook',
    category: 'Budgeting & Saving',
    author: 'Amara Okafor',
    authorImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1a4c15496-1763297551142.png",
    authorAlt: 'Professional headshot of Nigerian woman with braided hair in blue blazer smiling at camera',
    readTime: 8,
    publishDate: '15 Nov 2025',
    views: 12450,
    difficulty: 'beginner',
    isBookmarked: false,
    isTrending: true
  },
  {
    id: '2',
    title: 'M-Pesa Investment Strategies: Growing Your Money Through Mobile Banking',
    excerpt: 'Unlock the investment potential of M-Pesa beyond transactions. Explore savings products, micro-investments, and wealth-building opportunities.',
    image: "https://images.unsplash.com/photo-1727641515078-62f191091db9",
    alt: 'Close-up of smartphone displaying mobile banking app with financial charts and green growth indicators',
    category: 'FinTech & Mobile Money',
    author: 'Kwame Mensah',
    authorImage: "https://img.rocket.new/generatedImages/rocket_gen_img_181d31720-1763299053647.png",
    authorAlt: 'Professional portrait of Ghanaian man in grey suit with short hair against neutral background',
    readTime: 12,
    publishDate: '12 Nov 2025',
    views: 9823,
    difficulty: 'intermediate',
    isBookmarked: true,
    isTrending: true
  },
  {
    id: '3',
    title: 'Side Hustle Success: 15 Profitable Business Ideas for South Africans',
    excerpt: 'From online tutoring to craft businesses, discover side hustles that fit your skills and schedule. Real success stories from entrepreneurs across SA.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_13e3a546b-1764154836394.png",
    alt: 'South African entrepreneur working on laptop at home office with colorful handmade crafts displayed on shelves',
    category: 'Entrepreneurship',
    author: 'Thabo Ndlovu',
    authorImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1ab91fcfd-1763293904638.png",
    authorAlt: 'Headshot of South African man with short beard wearing casual denim shirt outdoors',
    readTime: 15,
    publishDate: '10 Nov 2025',
    views: 15672,
    difficulty: 'beginner',
    isBookmarked: false,
    isTrending: true
  },
  {
    id: '4',
    title: 'Understanding Nairobi Securities Exchange: A Beginner\'s Investment Guide',
    excerpt: 'Demystifying the NSE for first-time investors. Learn how to buy stocks, understand market trends, and build a diversified portfolio in Kenya.',
    image: "https://images.unsplash.com/photo-1621264448270-9ef00e88a935",
    alt: 'Stock market trading floor with digital screens showing financial data and traders analyzing charts',
    category: 'Investing',
    author: 'Grace Wanjiku',
    authorImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1fca82876-1763294352035.png",
    authorAlt: 'Professional Kenyan woman with natural hair in white blouse smiling confidently in modern office',
    readTime: 10,
    publishDate: '08 Nov 2025',
    views: 8234,
    difficulty: 'intermediate',
    isBookmarked: false,
    isTrending: false
  },
  {
    id: '5',
    title: 'Debt-Free Journey: How I Paid Off ₦2 Million in 18 Months',
    excerpt: 'A personal story of overcoming debt through strategic planning, side income, and lifestyle changes. Practical tips you can apply today.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1fed92646-1764154837238.png",
    alt: 'Person cutting credit card with scissors on desk with calculator and debt payment plan documents',
    category: 'Debt Management',
    author: 'Chidinma Eze',
    authorImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1da2ecebc-1763295630273.png",
    authorAlt: 'Young Nigerian woman with short natural hair in yellow top smiling warmly at camera',
    readTime: 7,
    publishDate: '05 Nov 2025',
    views: 11289,
    difficulty: 'beginner',
    isBookmarked: true,
    isTrending: false
  },
  {
    id: '6',
    title: 'Cryptocurrency in Africa: Opportunities and Risks for 2025',
    excerpt: 'Navigate the crypto landscape with African context. Understand regulations, platforms, and smart investment strategies for digital currencies.',
    image: "https://images.unsplash.com/photo-1621501011941-c8ee93618c9a",
    alt: 'Golden Bitcoin cryptocurrency coin on laptop keyboard with financial charts displayed on screen',
    category: 'Investing',
    author: 'Yusuf Ibrahim',
    authorImage: "https://img.rocket.new/generatedImages/rocket_gen_img_14bb12857-1763292251273.png",
    authorAlt: 'Professional portrait of Nigerian man with beard in navy blue shirt against grey background',
    readTime: 14,
    publishDate: '03 Nov 2025',
    views: 13567,
    difficulty: 'advanced',
    isBookmarked: false,
    isTrending: true
  },
  {
    id: '7',
    title: 'Health Insurance Explained: Choosing the Right Plan for Your Family',
    excerpt: 'Compare health insurance options across Africa. Understand coverage, premiums, and how to maximize benefits for your family\'s needs.',
    image: "https://images.unsplash.com/photo-1722015150980-343c7fa0de6a",
    alt: 'African family of four sitting together reviewing health insurance documents with medical stethoscope on table',
    category: 'Insurance',
    author: 'Fatima Hassan',
    authorImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1b7bf661e-1763296538963.png",
    authorAlt: 'Professional headshot of woman wearing hijab in teal blazer with warm smile in office setting',
    readTime: 9,
    publishDate: '01 Nov 2025',
    views: 6891,
    difficulty: 'intermediate',
    isBookmarked: false,
    isTrending: false
  },
  {
    id: '8',
    title: 'The 50/30/20 Budget Rule: Adapting It for African Economies',
    excerpt: 'Learn how to apply the popular budgeting method to African income patterns. Practical examples with local currencies and cost of living.',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1feffc94e-1764154837530.png",
    alt: 'Overhead view of budget planning worksheet with calculator, pen, and colorful pie chart showing expense categories',
    category: 'Budgeting & Saving',
    author: 'Amara Okafor',
    authorImage: "https://img.rocket.new/generatedImages/rocket_gen_img_1a4c15496-1763297551142.png",
    authorAlt: 'Professional headshot of Nigerian woman with braided hair in blue blazer smiling at camera',
    readTime: 6,
    publishDate: '29 Oct 2025',
    views: 10234,
    difficulty: 'beginner',
    isBookmarked: true,
    isTrending: false
  },
  {
    id: '9',
    title: 'Avoiding Mobile Money Scams: Red Flags and Protection Strategies',
    excerpt: 'Stay safe from fraud with our comprehensive guide to mobile money security. Learn to identify scams and protect your hard-earned money.',
    image: "https://images.unsplash.com/photo-1603899122634-f086ca5f5ddd",
    alt: 'Person holding smartphone with security warning notification and padlock icon on screen',
    category: 'FinTech & Mobile Money',
    author: 'Kwame Mensah',
    authorImage: "https://img.rocket.new/generatedImages/rocket_gen_img_181d31720-1763299053647.png",
    authorAlt: 'Professional portrait of Ghanaian man in grey suit with short hair against neutral background',
    readTime: 8,
    publishDate: '27 Oct 2025',
    views: 14892,
    difficulty: 'beginner',
    isBookmarked: false,
    isTrending: true
  }];


  const trendingArticles: TrendingArticle[] = [
  {
    id: '1',
    title: 'How to Build an Emergency Fund in Nigeria: A Step-by-Step Guide',
    image: "https://images.unsplash.com/photo-1624132156988-568bce99cadb",
    alt: 'Young African woman counting Nigerian naira banknotes at wooden desk with calculator and notebook',
    category: 'Budgeting',
    readTime: 8,
    views: 12450
  },
  {
    id: '3',
    title: 'Side Hustle Success: 15 Profitable Business Ideas for South Africans',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_19d26e633-1764154840402.png",
    alt: 'South African entrepreneur working on laptop at home office with colorful handmade crafts displayed on shelves',
    category: 'Entrepreneurship',
    readTime: 15,
    views: 15672
  },
  {
    id: '9',
    title: 'Avoiding Mobile Money Scams: Red Flags and Protection Strategies',
    image: "https://images.unsplash.com/photo-1603899122634-f086ca5f5ddd",
    alt: 'Person holding smartphone with security warning notification and padlock icon on screen',
    category: 'FinTech',
    readTime: 8,
    views: 14892
  },
  {
    id: '6',
    title: 'Cryptocurrency in Africa: Opportunities and Risks for 2025',
    image: "https://images.unsplash.com/photo-1621501011941-c8ee93618c9a",
    alt: 'Golden Bitcoin cryptocurrency coin on laptop keyboard with financial charts displayed on screen',
    category: 'Investing',
    readTime: 14,
    views: 13567
  }];


  useEffect(() => {
    if (isHydrated) {
      setArticles(mockArticles);
    }
  }, [isHydrated]);

  const handleBookmark = (articleId: string) => {
    setArticles((prevArticles) =>
    prevArticles.map((article) =>
    article.id === articleId ?
    { ...article, isBookmarked: !article.isBookmarked } :
    article
    )
    );
  };

  const getFilteredArticles = () => {
    let filtered = [...articles];

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (article) =>
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter((article) =>
      article.category.toLowerCase().includes(selectedCategory.toLowerCase())
      );
    }

    // Reading time filter
    if (readingTimeFilter !== 'all') {
      filtered = filtered.filter((article) => {
        if (readingTimeFilter === 'quick') return article.readTime < 5;
        if (readingTimeFilter === 'medium') return article.readTime >= 5 && article.readTime <= 10;
        if (readingTimeFilter === 'long') return article.readTime > 10;
        return true;
      });
    }

    // Difficulty filter
    if (difficultyFilter !== 'all') {
      filtered = filtered.filter((article) => article.difficulty === difficultyFilter);
    }

    // Sorting
    if (sortBy === 'popular') {
      filtered.sort((a, b) => b.views - a.views);
    } else if (sortBy === 'trending') {
      filtered.sort((a, b) => (b.isTrending ? 1 : 0) - (a.isTrending ? 1 : 0));
    }

    return filtered;
  };

  const filteredArticles = isHydrated ? getFilteredArticles() : mockArticles;

  return (
    <div className="min-h-screen bg-background pt-16">
      <div className="w-full px-4 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="max-w-7xl mx-auto mb-12">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Financial Wisdom for <span className="text-primary">African Success</span>
            </h1>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Discover practical guides, success stories, and expert insights tailored for African financial realities.
            </p>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <SearchBar
              onSearch={setSearchQuery}
              placeholder="Search articles, topics, or keywords..." />

          </div>

          {/* Category Filter */}
          <div className="mb-6">
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory} />

          </div>

          {/* Filter Controls */}
          <FilterControls
            readingTimeFilter={readingTimeFilter}
            difficultyFilter={difficultyFilter}
            sortBy={sortBy}
            onReadingTimeChange={setReadingTimeFilter}
            onDifficultyChange={setDifficultyFilter}
            onSortChange={setSortBy} />

        </div>

        {/* Main Content Grid */}
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Articles Grid */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <p className="text-text-secondary">
                  Showing <span className="font-semibold text-foreground">{filteredArticles.length}</span> articles
                </p>
              </div>

              {filteredArticles.length > 0 ?
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredArticles.map((article) =>
                <ArticleCard
                  key={article.id}
                  article={article}
                  onBookmark={handleBookmark} />

                )}
                </div> :

              <div className="text-center py-16 bg-card border border-border rounded-lg">
                  <p className="text-text-secondary text-lg mb-2">No articles found</p>
                  <p className="text-text-secondary text-sm">Try adjusting your filters or search query</p>
                </div>
              }
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              <TrendingSection articles={trendingArticles} />
              <NewsletterCTA />
            </div>
          </div>
        </div>
      </div>
    </div>);

};

export default BlogHubInteractive;