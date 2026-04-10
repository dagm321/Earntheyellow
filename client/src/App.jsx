import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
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
    // We wrap the sections below the Hero in a relative z-10 container 
    // so they sit ON TOP of the Hero's fixed dark background.
    <div className="bg-dark-900 text-white">
      <Hero />
      <div className="relative z-10 bg-dark-900 border-t border-white/10">
        <FeaturedSection />
        <CategoriesSection />
        <NewsletterSection />
      </div>
    </div>
  );
}

// AppContent handles the layout so we can hide the Navbar on the Home page
function AppContent() {
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  return (
    <div className="min-h-screen bg-dark-900 text-white flex flex-col">
      {/* Hide the global Navbar only on the Home Page because Hero has its own */}
      {!isHomePage && <Navbar />}

      {/* flex-grow pushes the Footer to the bottom */}
      <main className="flex-grow relative z-10">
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

      {/* Footer stays at the bottom of every page */}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ArticleProvider>
        <Router>
          <AppContent />
        </Router>
      </ArticleProvider>
    </ThemeProvider>
  );
}