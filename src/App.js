import React, { useState, useEffect } from 'react';
import AgeGate from './components/AgeGate';
import AccessDenied from './components/AccessDenied';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import PremiumPage from './pages/PremiumPage';

const AGE_VERIFIED_KEY = 'vidzone_age_verified';

function App() {
  const [ageStatus, setAgeStatus] = useState('pending');
  const [currentView, setCurrentView] = useState('home'); // 'home' | 'premium' | 'post'
  const [activeCategory, setActiveCategory] = useState(null);
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem(AGE_VERIFIED_KEY);
    if (stored === 'true') setAgeStatus('verified');
  }, []);

  const handleVerified = () => {
    localStorage.setItem(AGE_VERIFIED_KEY, 'true');
    setAgeStatus('verified');
  };

  const handleDenied = () => setAgeStatus('denied');

  // Category click → home grid filtered, close any open post
  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setCurrentView('home');
    setSelectedPost(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Logo click → full home reset
  const handleLogoClick = () => {
    setActiveCategory(null);
    setCurrentView('home');
    setSelectedPost(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePremiumClick = () => {
    setCurrentView('premium');
    setActiveCategory(null);
    setSelectedPost(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Open a post detail
  const handlePostOpen = (post) => {
    setSelectedPost(post);
    setCurrentView('post');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Back from post → return to home grid (keeps category/search intact)
  const handlePostBack = () => {
    setSelectedPost(null);
    setCurrentView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (ageStatus === 'pending') return <AgeGate onVerified={handleVerified} onDenied={handleDenied} />;
  if (ageStatus === 'denied') return <AccessDenied />;

  return (
    <div className="min-h-screen bg-dark">
      <Navbar
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
        onLogoClick={handleLogoClick}
        onPremiumClick={handlePremiumClick}
        currentView={currentView}
      />
      {currentView === 'premium' ? (
        <PremiumPage />
      ) : (
        <HomePage
          activeCategory={activeCategory}
          onCategoryChange={handleCategoryChange}
          selectedPost={selectedPost}
          onPostOpen={handlePostOpen}
          onPostBack={handlePostBack}
          currentView={currentView}
        />
      )}
    </div>
  );
}

export default App;
