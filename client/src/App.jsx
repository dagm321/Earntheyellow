import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ArticleProvider } from './context/ArticleContext';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar, Footer } from './components/Layout';
import { Hero, FeaturedSection, CategoriesSection, NewsletterSection } from './components/Home';
import { About, Philosophy } from './components/About';
import { ArticleList, ArticleDetail } from './components/Articles';
import { SelectedWorks } from './components/SelectedWorks';
import { Contact } from './components/Contact';

function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedSection />
      <CategoriesSection />
      <NewsletterSection />
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <ArticleProvider>
        <Router>
          <div className="min-h-screen bg-white dark:bg-dark-900 text-dark-900 dark:text-white transition-colors duration-300">
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<About />} />
                <Route path="/philosophy" element={<Philosophy />} />
                <Route path="/articles" element={<ArticleList />} />
                <Route path="/articles/:slug" element={<ArticleDetail />} />
                <Route path="/selected-works" element={<SelectedWorks />} />
                <Route path="/contact" element={<Contact />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </ArticleProvider>
    </ThemeProvider>
  );
}

export default App;