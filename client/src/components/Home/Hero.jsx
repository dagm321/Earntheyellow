import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1523961131990-5ea7c61b2107?w=1920&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900/90 via-dark-900/80 to-dark-900/95" />
      </div>

      {/* Animated gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-yellow-primary/5 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center px-4 py-2 bg-yellow-primary/10 border border-yellow-primary/20 rounded-full mb-8">
            <span className="w-2 h-2 bg-yellow-primary rounded-full mr-2 animate-pulse" />
            <span className="text-yellow-primary text-sm font-medium">Independent Analysis Platform</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold mb-6 leading-tight"
        >
          Understanding
          <span className="block gradient-text">Power & Systems</span>
        </motion.h1>

        <motion.p>
          We analyze political systems through institutions, state capacity, and historical patterns. 
          <span className="text-yellow-primary">
            Peace and stability are earned, not given.
          </span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link to="/articles" className="btn-primary text-lg">
            Explore Articles
          </Link>
          <Link to="/about" className="btn-secondary text-lg">
            Learn More
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 flex items-center justify-center space-x-8 text-gray-400"
        >
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-primary">50+</div>
            <div className="text-sm">Articles</div>
          </div>
          <div className="w-px h-12 bg-dark-600" />
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-primary">4</div>
            <div className="text-sm">Categories</div>
          </div>
          <div className="w-px h-12 bg-dark-600" />
          <div className="text-center">
            <div className="text-3xl font-bold text-yellow-primary">100%</div>
            <div className="text-sm">Independent</div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-yellow-primary/50 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-3 bg-yellow-primary rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
