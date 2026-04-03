import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Philosophy = () => {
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
              What <span className="gradient-text">Explains</span> What's Happening
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Our analytical philosophy focuses on understanding why political outcomes occur through the lens of systems, institutions, and historical patterns.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Philosophy */}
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
              We believe that political outcomes are not random—they emerge from identifiable structural factors that can be studied and understood.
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
                <svg className="w-10 h-10 text-yellow-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Systems</h3>
              <p className="text-gray-400 mb-6">
                Political systems are complex networks of interacting components. Understanding how these components influence each other helps explain outcomes.
              </p>
              <ul className="text-left text-gray-500 space-y-2 text-sm">
                <li>• Interdependencies between institutions</li>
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
                <svg className="w-10 h-10 text-yellow-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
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
                <svg className="w-10 h-10 text-yellow-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Historical Patterns</h3>
              <p className="text-gray-400 mb-6">
                Current politics are shaped by historical legacies. Path dependency means past decisions constrain present possibilities.
              </p>
              <ul className="text-left text-gray-500 space-y-2 text-sm">
                <li>• Path dependency and lock-in</li>
                <li>• Critical junctures and decisions</li>
                <li>• Legacy effects and shadows</li>
                <li>• Temporal depth in analysis</li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Things Happen Section */}
      <section className="py-20 bg-dark-900">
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
                Too often, political analysis focuses on surface-level events—the immediate trigger or the visible actor. We dig deeper to understand the structural conditions that make outcomes possible.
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
        </div>
      </section>

      {/* Structural Analysis Example */}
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
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Think Structurally?
            </h2>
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
    </>
  );
};

export default Philosophy;
