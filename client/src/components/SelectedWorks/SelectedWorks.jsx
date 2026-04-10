import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useArticles } from '../../context/ArticleContext';
import ArticleCard from '../Articles/ArticleCard';

const SelectedWorks = () => {
  const { featuredArticles, loading } = useArticles();

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-dark-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-yellow-primary/5 to-transparent" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Selected <span className="gradient-text">Works</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Our most important and influential analyses. These works represent our deepest engagement with political systems and structures.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Works */}
      <section className="py-12 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-primary"></div>
            </div>
          ) : featuredArticles.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg">No articles found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredArticles.map((article, index) => (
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

      {/* CTA Section */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Explore All Articles
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Browse our complete collection of analyses covering various aspects of political systems.
            </p>
            <Link to="/articles" className="btn-primary">
              View All Articles
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default SelectedWorks;