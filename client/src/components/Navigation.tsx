import { Moon, Plus, BarChart3, Lightbulb, Settings } from 'lucide-react';

type Section = 'dashboard' | 'log' | 'history' | 'insights' | 'settings';

interface NavigationProps {
  activeSection: Section;
  onSectionChange: (section: Section) => void;
}

export default function Navigation({ activeSection, onSectionChange }: NavigationProps) {
  const navItems: Array<{ id: Section; label: string; icon: React.ReactNode }> = [
    { id: 'dashboard', label: 'Dashboard', icon: <Moon size={20} /> },
    { id: 'log', label: 'Log Sleep', icon: <Plus size={20} /> },
    { id: 'history', label: 'History', icon: <BarChart3 size={20} /> },
    { id: 'insights', label: 'Insights', icon: <Lightbulb size={20} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={20} /> },
  ];

  return (
    <>
      {/* Desktop Navigation - Top Bar */}
      <nav className="hidden md:block sticky top-0 z-50 bg-white/60 backdrop-blur-md border-b border-[#E8D5E5] border-opacity-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="text-3xl">🌙</div>
              <h1 className="text-2xl font-medium text-[#2D2235]" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                Lunelle
              </h1>
            </div>

            {/* Nav Links */}
            <div className="flex items-center gap-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onSectionChange(item.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-300 ${
                    activeSection === item.id
                      ? 'text-[#F4A8C7] border-b-2 border-[#F4A8C7]'
                      : 'text-[#9B849E] hover:text-[#2D2235]'
                  }`}
                >
                  {item.icon}
                  <span className="text-sm font-medium">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation - Bottom Tab Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-t border-[#E8D5E5] border-opacity-50">
        <div className="flex items-center justify-around">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={`flex-1 flex flex-col items-center justify-center gap-1 py-3 transition-all duration-300 ${
                activeSection === item.id
                  ? 'text-[#F4A8C7]'
                  : 'text-[#9B849E]'
              }`}
            >
              {item.icon}
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>

      {/* Spacer for mobile to prevent content overlap */}
      <div className="md:hidden h-20" />
    </>
  );
}
