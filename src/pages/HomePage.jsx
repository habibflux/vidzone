import React, { useState, useMemo, useCallback, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import AdBanner from '../components/AdBanner';
import PostCard from '../components/PostCard';
import PostDetail from '../components/PostDetail';
import Footer from '../components/Footer';
import { POSTS } from '../data/postsData';

const PAGE_SIZE = 12;

export default function HomePage({
  activeCategory,
  onCategoryChange,
  selectedPost,
  onPostOpen,
  onPostBack,
  currentView,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Reset visible count when category or search changes
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [activeCategory]);

  // Handle search: clears active category filter to avoid conflicts
  const handleSearch = useCallback((val) => {
    setSearchQuery(val);
    if (val.trim()) onCategoryChange(null);
    setVisibleCount(PAGE_SIZE);
  }, [onCategoryChange]);

  // Filter posts
  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      return POSTS.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    if (activeCategory) {
      return POSTS.filter((p) => p.category === activeCategory);
    }
    return POSTS;
  }, [searchQuery, activeCategory]);

  const visiblePosts = filteredPosts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredPosts.length;

  // Post detail view — rendered here but nav state lives in App.js
  if (currentView === 'post' && selectedPost) {
    return (
      <div className="min-h-screen bg-dark">
        <PostDetail post={selectedPost} onBack={onPostBack} />
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark">
      <SearchBar value={searchQuery} onChange={handleSearch} />

      <div className="max-w-7xl mx-auto px-4">
        <div className="py-3">
          <AdBanner />
        </div>

        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-text-main font-display font-bold text-lg">
              {searchQuery.trim()
                ? `Results for "${searchQuery.trim()}"`
                : activeCategory
                ? activeCategory
                : 'Latest Posts'}
            </h2>
            <p className="text-muted text-xs mt-0.5">
              {filteredPosts.length} {filteredPosts.length === 1 ? 'post' : 'posts'} found
            </p>
          </div>
          {(searchQuery || activeCategory) && (
            <button
              onClick={() => {
                setSearchQuery('');
                onCategoryChange(null);
                setVisibleCount(PAGE_SIZE);
              }}
              className="text-primary hover:text-primary-light text-xs font-medium flex items-center gap-1 transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              Clear
            </button>
          )}
        </div>

        {visiblePosts.length > 0 ? (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-3">
              {visiblePosts.map((post) => (
                <PostCard key={post.id} post={post} onClick={onPostOpen} />
              ))}
            </div>

            {hasMore && (
              <div className="mt-8 mb-2">
                <button
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  className="w-full py-3.5 bg-dark-3 hover:bg-dark-4 border border-dark-4 hover:border-primary/30 text-text-sub hover:text-text-main font-semibold text-sm rounded-xl transition-all duration-150 flex items-center justify-center gap-2 group"
                >
                  <span>Load More</span>
                  <svg className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 bg-dark-3 border border-dark-4 rounded-2xl flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-muted/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-text-main font-semibold text-base mb-1">No results found</h3>
            <p className="text-text-sub text-sm max-w-xs">
              Try a different keyword or browse by category using the navigation above.
            </p>
            <button
              onClick={() => { setSearchQuery(''); onCategoryChange(null); }}
              className="mt-5 px-5 py-2.5 bg-primary hover:bg-primary-dark text-white text-sm font-semibold rounded-xl transition-colors"
            >
              Show All Posts
            </button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
