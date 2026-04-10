import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-dark-900 border-t border-dark-700 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Left - Logo + Description */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-yellow-primary rounded-lg flex items-center justify-center">
                <span className="text-dark-900 font-bold text-2xl">E</span>
              </div>
              <span className="text-2xl font-bold text-white">
                Earnthe<span className="text-yellow-primary">Yellow</span>
              </span>
            </div>
            <p className="text-gray-400 max-w-md">
              Independent political analysis platform focused on understanding power, systems, and historical patterns. We provide neutral, structured analysis of political systems.
            </p>
            <p className="text-gray-500 text-sm mt-6">
              This platform is independent and neutral. It does not promote political positions.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="text-yellow-primary font-medium mb-6">Quick Links</h4>
            <div className="space-y-3 text-gray-400">
              <Link to="/" className="block hover:text-white transition-colors">Home</Link>
              <Link to="/about" className="block hover:text-white transition-colors">About</Link>
              <Link to="/philosophy" className="block hover:text-white transition-colors">Philosophy</Link>
              <Link to="/articles" className="block hover:text-white transition-colors">Articles</Link>
            </div>
          </div>

          {/* Categories */}
          <div className="md:col-span-4">
            <h4 className="text-yellow-primary font-medium mb-6">Categories</h4>
            <div className="grid grid-cols-2 gap-y-3 text-gray-400">
              <div>Social Structures</div>
              <div>Historical Structures</div>
              <div>Theory &amp; Frameworks</div>
              <div>Deep Reports</div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-dark-700 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <div>© 2026 EarntheYellow. All rights reserved.</div>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
            <Link to="/about" className="hover:text-white transition-colors">About</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;