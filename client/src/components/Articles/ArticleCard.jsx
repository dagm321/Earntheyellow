import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const ArticleCard = ({ article }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="card group h-full flex flex-col"
    >
      <div className="flex items-center justify-between mb-4">
        <span className="px-3 py-1 bg-yellow-primary/10 text-yellow-primary text-xs font-medium rounded-full">
          {article.category}
        </span>
        <span className="text-gray-500 text-sm">{article.readTime} min read</span>
      </div>

      <Link to={`/articles/${article.slug}`} className="flex-grow">
        <h2 className="text-xl font-bold text-white mb-3 group-hover:text-yellow-primary transition-colors line-clamp-2">
          {article.title}
        </h2>
        <p className="text-gray-400 mb-4 line-clamp-3">{article.abstract}</p>
      </Link>

      <div className="mt-auto pt-4 border-t border-dark-700">
        <div className="flex items-center justify-between">
          <span className="text-gray-500 text-sm">
            {formatDate(article.publishedAt)}
          </span>
          <Link
            to={`/articles/${article.slug}`}
            className="text-yellow-primary text-sm font-medium group-hover:underline"
          >
            Read Analysis →
          </Link>
        </div>
      </div>
    </motion.article>
  );
};

export default ArticleCard;
