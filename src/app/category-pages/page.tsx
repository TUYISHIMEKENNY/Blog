import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import CategoryPagesInteractive from './components/CategoryPagesInteractive';

export const metadata: Metadata = {
  title: 'Category Pages - MoneyWay Africa',
  description: 'Explore curated financial education content across Personal Finance, Entrepreneurship, Mobile Money & FinTech, and Investing categories. Find step-by-step guides, expert insights, and success stories tailored for African audiences.',
};

export default function CategoryPagesPage() {
  return (
    <>
      <Header />
      <CategoryPagesInteractive />
    </>
  );
}