import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import BlogHubInteractive from './components/BlogHubInteractive';

export const metadata: Metadata = {
  title: 'Blog Hub - MoneyWay Africa',
  description: 'Explore comprehensive financial education content with advanced filtering, trending topics, and personalized recommendations. Discover step-by-step guides, success stories, and expert insights tailored for African financial realities.',
};

export default function BlogHubPage() {
  return (
    <>
      <Header />
      <BlogHubInteractive />
    </>
  );
}