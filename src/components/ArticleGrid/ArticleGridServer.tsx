import { getCompositions } from '@/data/compositions';
import ArticleGrid from './ArticleGrid';

export const dynamic = 'force-static';

export default function ArticleGridServer() {
  const columns = 5;
  const compositions = getCompositions(columns);

  return <ArticleGrid images={compositions} columns={columns} />;
}
