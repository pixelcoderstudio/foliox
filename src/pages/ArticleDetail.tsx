import { useParams } from 'react-router';
import { articles } from '@/data/articles';
import ArticleLayout from '@/layouts/ArticleLayout';
import NotFound from './NotFound';

export default function ArticleDetail() {
  const { slug } = useParams();
  const article = articles.find((entry) => entry.slug === slug);
  return article ? <ArticleLayout article={article} /> : <NotFound />;
}
