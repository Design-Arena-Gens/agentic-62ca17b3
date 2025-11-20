'use client';

import { useEffect, useState } from 'react';
import Logo from './Logo';

export default function PromotionalPoster() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-navy via-[#0D1F3C] to-navy">
      {/* Animated stars background */}
      <div className="absolute inset-0">
        {mounted && [...Array(100)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse-slow"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              opacity: Math.random() * 0.7 + 0.3,
            }}
          />
        ))}
      </div>

      {/* Orbital paths */}
      <svg className="absolute inset-0 w-full h-full opacity-20">
        <ellipse
          cx="50%"
          cy="50%"
          rx="40%"
          ry="25%"
          fill="none"
          stroke="url(#orbitGradient)"
          strokeWidth="2"
          className="orbit-path"
        />
        <ellipse
          cx="50%"
          cy="50%"
          rx="30%"
          ry="18%"
          fill="none"
          stroke="url(#orbitGradient2)"
          strokeWidth="1.5"
          className="orbit-path"
          style={{ animationDelay: '0.5s' }}
        />
        <defs>
          <linearGradient id="orbitGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#FF6B35" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="orbitGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF6B35" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#00E5FF" stopOpacity="0.4" />
          </linearGradient>
        </defs>
      </svg>

      {/* Main content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Logo */}
        <div className="flex justify-center mb-8 animate-float">
          <Logo size={120} />
        </div>

        {/* Main title */}
        <h1 className="text-6xl md:text-8xl font-bold mb-6">
          <span className="bg-gradient-to-r from-electric-cyan via-white to-electric-cyan bg-clip-text text-transparent">
            ASTRO-LINK
          </span>
        </h1>

        {/* Tagline */}
        <p className="text-3xl md:text-5xl font-light mb-12 text-electric-cyan text-glow">
          Connecting Tomorrow, Today.
        </p>

        {/* Rocket launch visualization */}
        <div className="relative w-full max-w-3xl mx-auto h-96 mb-12">
          {/* Cloud layer */}
          <div className="absolute bottom-0 left-0 right-0 h-32">
            <div className="absolute bottom-0 left-1/4 w-48 h-24 bg-gradient-to-t from-gray-400/30 to-transparent rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 right-1/4 w-56 h-28 bg-gradient-to-t from-gray-400/20 to-transparent rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-20 bg-gradient-to-t from-gray-400/40 to-transparent rounded-full blur-xl"></div>
          </div>

          {/* Rocket silhouette */}
          <svg
            className="absolute left-1/2 -translate-x-1/2 bottom-16"
            width="60"
            height="180"
            viewBox="0 0 60 180"
          >
            {/* Rocket body */}
            <path
              d="M 20 180 L 20 60 L 30 20 L 40 60 L 40 180 Z"
              fill="url(#rocketGradient)"
            />
            {/* Rocket nose */}
            <path
              d="M 20 60 L 30 10 L 40 60 Z"
              fill="#00E5FF"
            />
            {/* Fins */}
            <path d="M 20 140 L 5 160 L 20 160 Z" fill="#FF6B35" opacity="0.8" />
            <path d="M 40 140 L 55 160 L 40 160 Z" fill="#FF6B35" opacity="0.8" />
            {/* Window */}
            <circle cx="30" cy="80" r="6" fill="#00E5FF" opacity="0.6" />

            {/* Exhaust flames */}
            <path
              d="M 24 180 L 22 200 L 26 195 Z"
              fill="#FF6B35"
              className="animate-pulse"
            />
            <path
              d="M 30 180 L 30 205 L 32 195 Z"
              fill="#FFD700"
              className="animate-pulse"
              style={{ animationDelay: '0.2s' }}
            />
            <path
              d="M 36 180 L 38 200 L 34 195 Z"
              fill="#FF6B35"
              className="animate-pulse"
              style={{ animationDelay: '0.1s' }}
            />

            <defs>
              <linearGradient id="rocketGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#00E5FF" />
                <stop offset="100%" stopColor="#0A4D7A" />
              </linearGradient>
            </defs>
          </svg>

          {/* Launch trail */}
          <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-1 h-64 bg-gradient-to-t from-bright-orange via-yellow-400 to-transparent opacity-60 blur-sm"></div>
        </div>

        {/* Mission details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-navy/60 backdrop-blur-sm border border-electric-cyan/30 rounded-lg p-6 hover:border-electric-cyan transition-all">
            <div className="text-4xl mb-2">🛰️</div>
            <h3 className="text-xl font-semibold mb-2 text-electric-cyan">Micro-Satellite</h3>
            <p className="text-gray-300">Advanced communication technology for global connectivity</p>
          </div>
          <div className="bg-navy/60 backdrop-blur-sm border border-electric-cyan/30 rounded-lg p-6 hover:border-electric-cyan transition-all">
            <div className="text-4xl mb-2">🚀</div>
            <h3 className="text-xl font-semibold mb-2 text-electric-cyan">Launch Ready</h3>
            <p className="text-gray-300">Next-generation orbital deployment system</p>
          </div>
          <div className="bg-navy/60 backdrop-blur-sm border border-electric-cyan/30 rounded-lg p-6 hover:border-electric-cyan transition-all">
            <div className="text-4xl mb-2">🌍</div>
            <h3 className="text-xl font-semibold mb-2 text-electric-cyan">Global Network</h3>
            <p className="text-gray-300">Seamless worldwide communication coverage</p>
          </div>
        </div>

        {/* CTA */}
        <button className="bg-gradient-to-r from-electric-cyan to-bright-orange text-navy px-12 py-4 rounded-full text-xl font-bold hover:scale-105 transition-transform shadow-lg shadow-electric-cyan/50">
          Learn More
        </button>
      </div>

      {/* Bottom gradient overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-navy to-transparent"></div>
    </div>
  );
}
