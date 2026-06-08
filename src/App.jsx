import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import PremiumPage from './pages/PremiumPage';
import InsightsPage from './pages/InsightsPage';
import ArticleDetailPage from './pages/ArticleDetailPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [articleId, setArticleId] = useState(null);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      
      // Cek apakah hash adalah article detail
      if (hash.startsWith('article-')) {
        const id = hash.replace('article-', '');
        setArticleId(id);
        setCurrentPage('article-detail');
      } else {
        setCurrentPage(hash || 'home');
        setArticleId(null);
      }
    };
    
    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'premium':
        return <PremiumPage />;
      case 'insights':
        return <InsightsPage />;
      case 'article-detail':
        return <ArticleDetailPage articleId={articleId} />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="bg-gray-50 text-gray-900 antialiased min-h-screen">
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default App;