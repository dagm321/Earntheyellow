import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-800 border-t border-dark-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-yellow-primary rounded-lg flex items-center justify-center">
                <span className="text-dark-900 font-bold text-xl">Ε</span>
              </div>
              <span className="text-xl font-bold text-white">
                Earnthe<span className="text-yellow-primary">Yellow</span>
              </span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Independent political analysis platform focused on understanding power, systems, and historical patterns. We provide neutral, structured analysis of political systems.
            </p>
            <p className="text-sm text-gray-500">
              This platform is independent and neutral. It does not promote political positions.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-yellow-primary transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-yellow-primary transition-colors">About</Link></li>
              <li><Link to="/philosophy" className="text-gray-400 hover:text-yellow-primary transition-colors">Philosophy</Link></li>
              <li><Link to="/articles" className="text-gray-400 hover:text-yellow-primary transition-colors">Articles</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Categories</h3>
            <ul className="space-y-2">
              <li><Link to="/articles?category=Social+Structures" className="text-gray-400 hover:text-yellow-primary transition-colors">Social Structures</Link></li>
              <li><Link to="/articles?category=Historical+Structures" className="text-gray-400 hover:text-yellow-primary transition-colors">Historical Structures</Link></li>
              <li><Link to="/articles?category=Theory+%26+Frameworks" className="text-gray-400 hover:text-yellow-primary transition-colors">Theory & Frameworks</Link></li>
              <li><Link to="/articles?category=Deep+Reports" className="text-gray-400 hover:text-yellow-primary transition-colors">Deep Reports</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-dark-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm">
            © {currentYear} EarntheYellow. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/contact" className="text-gray-500 hover:text-yellow-primary transition-colors text-sm">Contact</Link>
            <Link to="/about" className="text-gray-500 hover:text-yellow-primary transition-colors text-sm">About</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
