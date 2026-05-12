import { useState } from 'react';
import { useSleepStore } from '@/hooks/useSleepStore';
import Navigation from '@/components/Navigation';
import Dashboard from '@/components/sections/Dashboard';
import LogSleep from '@/components/sections/LogSleep';
import History from '@/components/sections/History';
import Insights from '@/components/sections/Insights';
import Settings from '@/components/sections/Settings';
import WelcomeModal from '@/components/WelcomeModal';

type Section = 'dashboard' | 'log' | 'history' | 'insights' | 'settings';

/**
 * Lunelle - Personal Sleep Tracker
 * 
 * Design System: Sophisticated Wellness Elegance
 * - Premium, refined aesthetic with strategic color use
 * - Pink (#F4A8C7) for primary actions and key metrics
 * - Blue (#A8C8F4) for secondary information
 * - Lavender (#C8A8F4) for special moments
 * - Blush white (#F9EEF5) as primary background
 * 
 * Typography:
 * - Cormorant Garamond (400-500): Headings
 * - DM Sans (400-500): Body text
 * - Playfair Display Italic: Quotes
 */
export default function Home() {
  const [activeSection, setActiveSection] = useState<Section>('dashboard');
  const { store, isLoaded } = useSleepStore();
  const [showWelcome, setShowWelcome] = useState(() => {
    // Only show welcome if user hasn't been welcomed before
    const hasBeenWelcomed = localStorage.getItem('lunelle-welcomed');
    return !hasBeenWelcomed;
  });

  const handleWelcomeClose = () => {
    localStorage.setItem('lunelle-welcomed', 'true');
    setShowWelcome(false);
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#F9EEF5] via-[#FFF5FB] to-[#F9EEF5] flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🌙</div>
          <p className="text-[#9B849E] font-medium">Loading Lunelle...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F9EEF5] via-[#FFF5FB] to-[#F9EEF5]">
      {/* Ambient floating blobs background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{
            background: 'radial-gradient(circle, #F4A8C7 0%, transparent 70%)',
            top: '-100px',
            right: '-100px',
            animation: 'float 10s ease-in-out infinite',
          }}
        />
        <div
          className="absolute w-96 h-96 rounded-full opacity-15 blur-3xl"
          style={{
            background: 'radial-gradient(circle, #A8C8F4 0%, transparent 70%)',
            bottom: '-100px',
            left: '-100px',
            animation: 'float 12s ease-in-out infinite 2s',
          }}
        />
        <div
          className="absolute w-80 h-80 rounded-full opacity-10 blur-3xl"
          style={{
            background: 'radial-gradient(circle, #C8A8F4 0%, transparent 70%)',
            top: '50%',
            right: '10%',
            animation: 'float 14s ease-in-out infinite 4s',
          }}
        />
      </div>

      {/* Subtle noise texture overlay */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" result="noise" /%3E%3C/filter%3E%3Crect width="400" height="400" fill="%23000" filter="url(%23noiseFilter)" opacity="0.05"/%3E%3C/svg%3E")',
          backgroundSize: '400px 400px',
        }}
      />

      {/* Content */}
      <div className="relative z-10">
        <Navigation activeSection={activeSection} onSectionChange={setActiveSection} />

        <main className="container mx-auto py-8 md:py-12">
          {/* Dashboard Section */}
          {activeSection === 'dashboard' && (
            <div className="animate-fade-slide-up">
              <Dashboard />
            </div>
          )}

          {/* Log Sleep Section */}
          {activeSection === 'log' && (
            <div className="animate-fade-slide-up">
              <LogSleep />
            </div>
          )}

          {/* History Section */}
          {activeSection === 'history' && (
            <div className="animate-fade-slide-up">
              <History />
            </div>
          )}

          {/* Insights Section */}
          {activeSection === 'insights' && (
            <div className="animate-fade-slide-up">
              <Insights />
            </div>
          )}

          {/* Settings Section */}
          {activeSection === 'settings' && (
            <div className="animate-fade-slide-up">
              <Settings />
            </div>
          )}
        </main>
      </div>

      {/* Welcome Modal */}
      {showWelcome && <WelcomeModal onClose={handleWelcomeClose} />}

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          25% {
            transform: translateY(-20px) translateX(10px);
          }
          50% {
            transform: translateY(-40px) translateX(-10px);
          }
          75% {
            transform: translateY(-20px) translateX(10px);
          }
        }
      `}</style>
    </div>
  );
}
