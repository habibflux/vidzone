import React, { useState } from 'react';

export default function PostCard({ post, onClick }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      onClick={() => onClick(post)}
      className="group relative cursor-pointer bg-card-bg rounded-xl overflow-hidden border border-dark-4 hover:border-primary/40 transition-all duration-200 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-0.5 active:scale-95"
    >
      {/* Portrait image wrapper — 3:4 ratio */}
      <div className="relative w-full" style={{ paddingBottom: '133.33%' }}>
        {imgError ? (
          <div className="absolute inset-0 bg-dark-4 flex items-center justify-center">
            <svg className="w-10 h-10 text-muted/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        ) : (
          <img
            src={post.image}
            alt={post.title}
            onError={() => setImgError(true)}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        )}

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

        {/* Play button overlay on hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <div className="w-12 h-12 bg-primary/90 rounded-full flex items-center justify-center shadow-lg shadow-primary/30 backdrop-blur-sm">
            <svg className="w-5 h-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>

        {/* Category badge */}
        <div className="absolute top-2 left-2">
          <span className="bg-primary/90 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md">
            {post.category}
          </span>
        </div>

        {/* Views at bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-2.5">
          <h3 className="text-white text-xs font-semibold leading-tight line-clamp-2 mb-1.5">
            {post.title}
          </h3>
          <div className="flex items-center gap-1 text-white/70">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            <span className="text-[10px] font-medium">{post.views}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
