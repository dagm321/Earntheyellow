import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useArticles } from '../../context/ArticleContext';

const FeaturedSection = () => {
  const { featuredArticles } = useArticles();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="py-20 bg-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className="section-title">
              Selected <span className="gradient-text">Works</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Our most important and influential analyses that provide deep insights into political systems and structures.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredArticles.slice(0, 3).map((article, index) => (
              <motion.div key={article._id} variants={itemVariants}>
                <Link to={`/articles/${article.slug}`} className="group block h-full">
                  <article className="card h-full flex flex-col hover:transform hover:scale-105 transition-all duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-3 py-1 bg-yellow-primary/10 text-yellow-primary text-xs font-medium rounded-full">
                        {article.category}
                      </span>
                      <span className="text-gray-500 text-sm">{article.readTime} min read</span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-yellow-primary transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-gray-400 flex-grow line-clamp-3">{article.abstract}</p>
                    <div className="mt-4 pt-4 border-t border-dark-700">
                      <span className="text-yellow-primary text-sm font-medium group-hover:underline">
                        Read Analysis →
                      </span>
                    </div>
                  </article>
                </Link>
              </motion.div>
            ))}
          </div>

          <motion.div variants={itemVariants} className="text-center mt-12">
            <Link to="/selected-works" className="btn-secondary">
              View All Selected Works
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedSection;
