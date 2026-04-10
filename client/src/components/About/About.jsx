import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const About = () => {
  const globalContributors = [
    { emoji: '🇦🇺', name: 'Australia' },
    { emoji: '🇺🇸', name: 'United States' },
    { emoji: '🇨🇦', name: 'Canada' },
    { emoji: '🇩🇪', name: 'Germany' },
    { emoji: '🇷🇼', name: 'Rwanda' },
    { emoji: '🇬🇧', name: 'United Kingdom' },
    { emoji: '🇸🇪', name: 'Sweden' },
    { emoji: '🇳🇴', name: 'Norway' },
    { emoji: '🇳🇱', name: 'Netherlands' },
    { emoji: '🇮🇱', name: 'Israel' },
    { emoji: '🇦🇪', name: 'UAE' },
    { emoji: '🇸🇦', name: 'Saudi Arabia' },
    { emoji: '🇿🇦', name: 'South Africa' },
    { emoji: '🇰🇪', name: 'Kenya' },
    { emoji: '🇳🇿', name: 'New Zealand' },
    { emoji: '🇨🇳', name: 'China' },
    { emoji: '🇮🇹', name: 'Italy' },
  ];

  // Duplicate the array for seamless infinite loop
  const duplicatedContributors = [...globalContributors, ...globalContributors];

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-dark-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-yellow-primary/5 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              About <span className="gradient-text">EarntheYellow</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              “Earn the Yellow” draws from the yellow in the Ethiopian flag, often associated with peace. We see peace not as something natural or guaranteed — it is something that must be built and maintained. Peace comes from strong institutions, effective governance, and an informed society. It is earned. By contrast, the other colors in our flag represent conditions that exist regardless of our effort. But yellow depends on our choices, systems, and discipline. To “earn the yellow” is to recognize that peace and stability are not given — they are achieved.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-gray-300 text-lg mb-6">
                EarntheYellow provides neutral, structured analysis of political systems. We explain why political outcomes happen by examining institutions, state capacity, and long-term historical dynamics.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Our platform serves as an educational resource for those seeking to understand the complexities of political systems beyond simple narratives. We believe that informed citizens are essential for healthy democracies.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-yellow-primary/10 to-transparent border border-yellow-primary/20 rounded-2xl p-8"
            >
              <div className="flex items-start space-x-4 mb-6">
                <div className="w-12 h-12 bg-yellow-primary rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-6 h-6 text-dark-900"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Core Principle</h3>
                  <p className="text-yellow-primary font-medium">
                    "Peace and stability are not given—they are earned through strong systems, informed populations, and institutional development."
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What We're Not Section */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Our Approach</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              We maintain strict neutrality and independence in our analysis.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* We ARE */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="card border-green-500/20"
            >
              <h3 className="text-xl font-bold text-green-400 mb-4 flex items-center">
                <svg
                  className="w-6 h-6 mr-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                We ARE
              </h3>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">•</span>
                  <span>Educational — We help users understand political systems</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">•</span>
                  <span>Analytical — Examines institutions and structural dynamics</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">•</span>
                  <span>Neutral and independent — Maintains distance from political positions</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-400 mr-2">•</span>
                  <span>System-focused — Emphasizes underlying causes over surface events</span>
                </li>
              </ul>
            </motion.div>

            {/* We Are NOT */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="card border-red-500/20"
            >
              <h3 className="text-xl font-bold text-red-400 mb-4 flex items-center">
                <svg
                  className="w-6 h-6 mr-2"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
                We Are NOT
              </h3>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-start">
                  <span className="text-red-400 mr-2">•</span>
                  <span>Not a news outlet — Focused on analysis rather than reporting</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-2">•</span>
                  <span>Not an advocacy platform — Does not promote political positions</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-2">•</span>
                  <span>Not opinion-driven — Prioritizes structured, evidence-based analysis</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-400 mr-2">•</span>
                  <span>Not emotionally driven — Maintains a consistent, professional tone</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Analytical Framework */}
      <section className="py-20 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold mb-6">Our Analytical Framework</h2>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto">
              Political outcomes are not random. They emerge from identifiable structural factors that can be studied and understood.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Systems */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="card text-center hover:border-yellow-primary/50"
            >
              <div className="w-20 h-20 bg-yellow-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg
                  className="w-10 h-10 text-yellow-primary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Systems</h3>
              <p className="text-gray-400 mb-6">
                Political systems are complex networks of interacting components—actors, institutions, and processes. Understanding these interdependencies helps explain political outcomes.
              </p>
              <ul className="text-left text-gray-500 space-y-2 text-sm">
                <li>• Where systems meet and interact</li>
                <li>• Feedback loops and amplification</li>
                <li>• System boundaries and interfaces</li>
                <li>• Emergent properties</li>
              </ul>
            </motion.div>

            {/* Institutions */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="card text-center hover:border-yellow-primary/50"
            >
              <div className="w-20 h-20 bg-yellow-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg
                  className="w-10 h-10 text-yellow-primary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Institutions</h3>
              <p className="text-gray-400 mb-6">
                Formal and informal rules shape political behavior. Institutions create incentives, constrain actions, and structure political competition.
              </p>
              <ul className="text-left text-gray-500 space-y-2 text-sm">
                <li>• Formal rules and constitutions</li>
                <li>• Informal norms and practices</li>
                <li>• State capacity and implementation</li>
                <li>• Institutional design effects</li>
              </ul>
            </motion.div>

            {/* Historical Patterns */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="card text-center hover:border-yellow-primary/50"
            >
              <div className="w-20 h-20 bg-yellow-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg
                  className="w-10 h-10 text-yellow-primary"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Historical Patterns</h3>
              <p className="text-gray-400 mb-6">
                Current politics are shaped by historical legacies. Path dependence means past decisions create lasting constraints and lock-in effects.
              </p>
              <ul className="text-left text-gray-500 space-y-2 text-sm">
                <li>• Path dependency and lock-in</li>
                <li>• Critical junctures and decisions</li>
                <li>• Historical legacies and their enduring effects</li>
                <li>• Historical context and long-term perspective</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Article Structure */}
      <section className="py-20 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-6">Our Article Structure</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Every article follows a rigorous analytical structure to ensure comprehensive examination.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { num: '01', title: 'System Definition', desc: 'Define the political system or phenomenon being analyzed' },
              { num: '02', title: 'Structural Analysis', desc: 'Examine the institutional arrangements and their interactions' },
              { num: '03', title: 'Historical Context', desc: 'Trace the development and path dependencies' },
              { num: '04', title: 'Evidence & Conclusion', desc: 'Present data and derive evidence-based conclusions' },
            ].map((step, index) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="card"
              >
                <div className="text-4xl font-bold text-yellow-primary/30 mb-4">{step.num}</div>
                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </div>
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
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Think Structurally?</h2>
            <p className="text-gray-400 text-lg mb-8">
              Explore our articles and gain deeper understanding of political systems.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/articles" className="btn-primary">
                Browse Articles
              </Link>
              <Link to="/selected-works" className="btn-secondary">
                Selected Works
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Global Contributors Section - NOW JUST ABOVE "Join Our Community" */}
      {/* Bigger flags + Infinite seamless loop marquee (no scrollbar, no dots, no manual scroll indicator) */}
      <section className="py-20 bg-dark-800 border-t border-b border-yellow-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Global Contributors</h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              EarntheYellow has contributors all across the globe, each bringing unique perspectives and expertise to our neutral, structural analysis of political systems.
            </p>
          </motion.div>

          {/* Infinite looping marquee - no scrollbar or indicators */}
          <div className="overflow-hidden py-6">
            <motion.div
              className="flex items-center gap-16 md:gap-20 min-w-max"
              animate={{ x: ['0%', '-50%'] }}
              transition={{
                duration: 40,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              {duplicatedContributors.map((contributor, index) => (
                <div
                  key={`${contributor.name}-${index}`}
                  className="flex flex-col items-center group flex-shrink-0"
                >
                  <div className="text-[5rem] md:text-[6.5rem] transition-transform duration-300 group-hover:scale-110">
                    {contributor.emoji}
                  </div>
                  <span className="mt-4 text-xs md:text-sm font-medium text-gray-500 tracking-wider uppercase">
                    {contributor.name}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Join Us Section */}
      <section className="py-20 bg-dark-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-yellow-primary/10 to-transparent border border-yellow-primary/20 rounded-2xl p-8 md:p-12"
          >
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">Join Our Community</h2>
              <p className="text-gray-400">Subscribe to receive updates on new analyses and publications.</p>
            </div>

            <form className="space-y-4 max-w-md mx-auto">
              <input
                type="text"
                placeholder="Your name"
                className="input-field"
                required
              />
              <input
                type="email"
                placeholder="Your email"
                className="input-field"
                required
              />
              <button type="submit" className="btn-primary w-full">
                Subscribe
              </button>
            </form>

            <p className="text-center text-gray-500 text-sm mt-6">
              Your information is kept private and never shared.
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default About;