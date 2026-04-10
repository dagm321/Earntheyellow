import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { useArticles } from '../../context/ArticleContext';
import ArticleCard from '../Articles/ArticleCard';

const Philosophy = () => {
  const { articles, loading, fetchArticles } = useArticles();

  useEffect(() => {
    fetchArticles({});
  }, [fetchArticles]);

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-10 bg-dark-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-yellow-primary/5 to-transparent" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              What <span className="gradient-text">Explains</span> What's Happening
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              here is where we try to explain contemporary politics.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Things Happen Section */}
      <section className="pt-10 pb-20 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold mb-6">
                Why Do Things <span className="gradient-text">Happen</span>?
              </h2>
              <p className="text-gray-300 text-lg mb-6">
                Too often, political analysis focuses on surface level events and on the immediate triggers or the visible actors. We dig deeper to understand the structural conditions that make outcomes possible.
              </p>
              <p className="text-gray-400 leading-relaxed mb-6">
                Our framework examines the underlying conditions: What institutional arrangements shaped incentives? How did historical developments create current constraints? What systemic factors created the context for this outcome?
              </p>
              <p className="text-yellow-primary font-medium">
                "Events are the outcome of structures acting over time."
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-dark-800 rounded-2xl p-8 border border-dark-700">
                <h3 className="text-xl font-bold text-white mb-6">Key Questions We Ask</h3>
                <ul className="space-y-4">
                  {[
                    { q: 'Structure', desc: 'What institutional arrangements exist?' },
                    { q: 'Agency', desc: 'How do actors navigate constraints?' },
                    { q: 'History', desc: 'What past decisions shape present options?' },
                    { q: 'Systems', desc: 'How do components interact and influence each other?' },
                    { q: 'Capacity', desc: 'What can institutions actually implement?' },
                    { q: 'Dynamics', desc: 'How do things change over time?' },
                  ].map((item, index) => (
                    <li key={index} className="flex items-start">
                      <span className="w-2 h-2 bg-yellow-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                      <div>
                        <span className="text-yellow-primary font-medium">{item.q}: </span>
                        <span className="text-gray-400">{item.desc}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>

          {/* Articles Section */}
          <section className="py-12 bg-dark-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {loading ? (
                <div className="flex items-center justify-center py-20">
                  <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-primary"></div>
                </div>
              ) : articles.length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-gray-400 text-lg">No articles found matching your criteria.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {articles.map((article, index) => (
                    <motion.div
                      key={article._id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                      <ArticleCard article={article} />
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </section>

        </div>
      </section>
    </>
  );
};

export default Philosophy;