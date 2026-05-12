import { useState } from 'react';
import { useSleepStore } from '@/hooks/useSleepStore';

interface WelcomeModalProps {
  onClose: () => void;
}

export default function WelcomeModal({ onClose }: WelcomeModalProps) {
  const [name, setName] = useState('');
  const { setUserName } = useSleepStore();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      setUserName(name.trim());
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm">
      <div className="glass-card w-full max-w-md mx-4 p-8 md:p-12">
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🌙</div>
          <h2 className="text-3xl font-medium text-[#2D2235] mb-2" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            Welcome to Lunelle
          </h2>
          <p className="text-[#9B849E]">Your personal sleep companion</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-[#2D2235] mb-2">
              What's your name?
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name..."
              className="w-full px-4 py-3 rounded-xl border border-[#E8D5E5] bg-white text-[#2D2235] placeholder-[#9B849E] focus:outline-none focus:ring-2 focus:ring-[#F4A8C7] focus:border-transparent transition-all duration-300"
              autoFocus
            />
          </div>

          <button
            type="submit"
            disabled={!name.trim()}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-[#F4A8C7] to-[#A8C8F4] text-white font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg"
          >
            Let's Begin ✨
          </button>
        </form>

        <p className="text-center text-xs text-[#9B849E] mt-6">
          Your data is stored locally on your device
        </p>
      </div>
    </div>
  );
}
