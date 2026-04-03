import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useArticles } from '../../context/ArticleContext';

const SelectedWorks = () => {
  const { featuredArticles } = useArticles();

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
      <section className="py-20 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: { transition: { staggerChildren: 0.2 } }
            }}
            className="space-y-8"
          >
            {featuredArticles.map((article, index) => (
              <motion.article
                key={article._id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="group"
              >
                <Link to={`/articles/${article.slug}`} className="block">
                  <div className="card hover:border-yellow-primary/50 transition-all duration-300">
                    <div className="flex flex-col md:flex-row md:items-center gap-6">
                      <div className="flex-grow">
                        <div className="flex items-center space-x-4 mb-4">
                          <span className="px-3 py-1 bg-yellow-primary/10 text-yellow-primary text-xs font-medium rounded-full">
                            {article.category}
                          </span>
                          <span className="text-gray-500 text-sm">{article.readTime} min read</span>
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold text-white mb-3 group-hover:text-yellow-primary transition-colors">
                          {article.title}
                        </h2>
                        <p className="text-gray-400 mb-4 line-clamp-2">{article.abstract}</p>
                        <div className="flex items-center space-x-4 text-sm">
                          <span className="text-yellow-primary font-medium group-hover:underline">
                            Read Full Analysis →
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </motion.div>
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
