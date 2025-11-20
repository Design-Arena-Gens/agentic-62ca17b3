'use client';

import { useState, useEffect } from 'react';
import Logo from '@/components/Logo';
import PromotionalPoster from '@/components/PromotionalPoster';
import MissionDashboard from '@/components/MissionDashboard';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'home' | 'mission'>('home');

  return (
    <main className="min-h-screen">
      <nav className="fixed top-0 w-full z-50 bg-navy/90 backdrop-blur-md border-b border-electric-cyan/20">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo size={40} />
            <span className="text-xl font-bold">ASTRO-LINK</span>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => setActiveTab('home')}
              className={`px-6 py-2 rounded-lg transition-all ${
                activeTab === 'home'
                  ? 'bg-electric-cyan text-navy font-semibold'
                  : 'bg-navy border border-electric-cyan/30 hover:border-electric-cyan'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => setActiveTab('mission')}
              className={`px-6 py-2 rounded-lg transition-all ${
                activeTab === 'mission'
                  ? 'bg-electric-cyan text-navy font-semibold'
                  : 'bg-navy border border-electric-cyan/30 hover:border-electric-cyan'
              }`}
            >
              Live Mission Status
            </button>
          </div>
        </div>
      </nav>

      <div className="pt-20">
        {activeTab === 'home' ? <PromotionalPoster /> : <MissionDashboard />}
      </div>
    </main>
  );
}
