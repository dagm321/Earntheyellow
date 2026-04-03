import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getArticleBySlug } from '../../utils/api';
import { sampleArticles } from '../../context/ArticleContext';

const ArticleDetail = () => {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchArticle = async () => {
      setLoading(true);
      try {
        const data = await getArticleBySlug(slug);
        setArticle(data);
        setError(null);
      } catch (err) {
        // Use sample data as fallback
        const found = sampleArticles.find(a => a.slug === slug);
        if (found) {
          setArticle(found);
          setError(null);
        } else {
          setError('Article not found');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchArticle();
  }, [slug]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-primary"></div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Article Not Found</h1>
          <p className="text-gray-400 mb-8">The article you're looking for doesn't exist.</p>
          <Link to="/articles" className="btn-primary">
            Browse Articles
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-12 bg-dark-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-yellow-primary/5 to-transparent" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/articles" className="inline-flex items-center text-yellow-primary hover:underline mb-6">
              ← Back to Articles
            </Link>
            
            <div className="flex items-center space-x-4 mb-4">
              <span className="px-3 py-1 bg-yellow-primary/10 text-yellow-primary text-sm font-medium rounded-full">
                {article.category}
              </span>
              <span className="text-gray-500 text-sm">{article.readTime} min read</span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              {article.title}
            </h1>

            <p className="text-xl text-gray-400 leading-relaxed mb-8">
              {article.abstract}
            </p>

            <div className="flex items-center text-gray-500 text-sm">
              <span>Published {formatDate(article.publishedAt)}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-12 bg-dark-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="prose prose-lg prose-invert max-w-none"
          >
            {/* Abstract */}
            <div className="card mb-8 border-yellow-primary/20">
              <h2 className="text-2xl font-bold text-yellow-primary mb-4">Abstract</h2>
              <p className="text-gray-300 leading-relaxed">{article.abstract}</p>
            </div>

            {/* System Definition */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                <span className="w-8 h-8 bg-yellow-primary/10 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-yellow-primary font-bold">1</span>
                </span>
                System Definition
              </h2>
              <p className="text-gray-300 leading-relaxed ml-11">{article.systemDefinition}</p>
            </div>

            {/* Structural Analysis */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                <span className="w-8 h-8 bg-yellow-primary/10 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-yellow-primary font-bold">2</span>
                </span>
                Structural Analysis
              </h2>
              <p className="text-gray-300 leading-relaxed ml-11">{article.structuralAnalysis}</p>
            </div>

            {/* Historical Context */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                <span className="w-8 h-8 bg-yellow-primary/10 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-yellow-primary font-bold">3</span>
                </span>
                Historical Context
              </h2>
              <p className="text-gray-300 leading-relaxed ml-11">{article.historicalContext}</p>
            </div>

            {/* Evidence/Data */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                <span className="w-8 h-8 bg-yellow-primary/10 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-yellow-primary font-bold">4</span>
                </span>
                Evidence & Data
              </h2>
              <p className="text-gray-300 leading-relaxed ml-11">{article.evidenceData}</p>
            </div>

            {/* Conclusion */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
                <span className="w-8 h-8 bg-yellow-primary/10 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-yellow-primary font-bold">5</span>
                </span>
                Conclusion
              </h2>
              <p className="text-gray-300 leading-relaxed ml-11">{article.conclusion}</p>
            </div>

            {/* References */}
            <div className="card bg-dark-800 border-dark-700 mt-12">
              <h2 className="text-2xl font-bold text-white mb-4">References</h2>
              <ul className="space-y-2">
                {article.references.map((ref, index) => (
                  <li key={index} className="text-gray-400 flex items-start">
                    <span className="text-yellow-primary mr-2">•</span>
                    <span>{ref}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Navigation */}
          <div className="mt-12 pt-8 border-t border-dark-700 flex justify-between">
            <Link to="/articles" className="btn-secondary">
              ← All Articles
            </Link>
            <Link to="/selected-works" className="btn-primary">
              Selected Works →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default ArticleDetail;
