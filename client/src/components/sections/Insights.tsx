import { useSleepStore } from '@/hooks/useSleepStore';
import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * Insights Section - Sleep score, personalized insights, and hygiene tips
 * 
 * Design: Sophisticated Wellness Elegance
 * - Sleep score in glowing circular badge
 * - Personalized insight cards based on data
 * - Horizontally scrollable tips carousel
 * - Rotating motivational quotes
 */
export default function Insights() {
  const { store, getSleepScore, getWeeklyAverage, getEntriesForDateRange } = useSleepStore();
  const [tipsScroll, setTipsScroll] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);

  const sleepScore = getSleepScore();
  const weeklyAvg = getWeeklyAverage();

  // Generate insights based on data
  const generateInsights = () => {
    const insights = [];
    const now = new Date();
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const weekEntries = getEntriesForDateRange(sevenDaysAgo, now);

    // Insight 1: Sleep consistency
    if (weekEntries.length > 0) {
      const avgHours = weekEntries.reduce((sum, e) => sum + e.durationHours, 0) / weekEntries.length;
      if (avgHours < store.sleepGoal - 1) {
        insights.push({
          icon: '😴',
          title: 'You need more sleep',
          body: `You've averaged ${avgHours.toFixed(1)} hours this week. Adults need 7–9 hours for optimal health. Try going to bed 30 minutes earlier.`,
        });
      } else if (avgHours >= store.sleepGoal) {
        insights.push({
          icon: '✨',
          title: 'Great sleep consistency!',
          body: `You've maintained an average of ${avgHours.toFixed(1)} hours this week. Keep up this healthy routine!`,
        });
      }
    }

    // Insight 2: Best sleep time
    if (weekEntries.length > 3) {
      const bestQuality = Math.max(...weekEntries.map((e) => e.quality));
      const bestEntry = weekEntries.find((e) => e.quality === bestQuality);
      if (bestEntry) {
        insights.push({
          icon: '🌙',
          title: 'Your best sleep night',
          body: `You sleep best on ${new Date(bestEntry.date).toLocaleDateString('en-US', { weekday: 'long' })}s. Try to maintain this schedule consistently.`,
        });
      }
    }

    // Insight 3: Quality correlation
    if (weekEntries.length > 0) {
      const highQualityEntries = weekEntries.filter((e) => e.quality >= 4);
      const avgHighQuality = highQualityEntries.length > 0
        ? highQualityEntries.reduce((sum, e) => sum + e.durationHours, 0) / highQualityEntries.length
        : 0;

      if (avgHighQuality > 0) {
        insights.push({
          icon: '💪',
          title: 'Quality peaks with duration',
          body: `Your sleep quality peaks when you log ${Math.round(avgHighQuality)} hours. Prioritize getting enough sleep!`,
        });
      }
    }

    return insights.length > 0 ? insights : [
      {
        icon: '📊',
        title: 'Start logging to get insights',
        body: 'Once you log a few nights of sleep, we\'ll provide personalized insights based on your patterns.',
      },
    ];
  };

  const tips = [
    { emoji: '📵', title: 'Avoid screens', body: '1 hour before bed' },
    { emoji: '🌡️', title: 'Keep it cool', body: '60-67°F (15-19°C)' },
    { emoji: '🌅', title: 'Consistent wake time', body: 'Even on weekends' },
    { emoji: '☕', title: 'Limit caffeine', body: 'After 2 PM' },
    { emoji: '🏃', title: 'Regular exercise', body: 'But not before bed' },
    { emoji: '🧘', title: 'Relaxation routine', body: 'Wind down 30 mins' },
  ];

  const quotes = [
    '"Sleep is the golden chain that ties health and our bodies together." — Thomas Dekker',
    '"A good laugh and a long sleep are the best cures in the doctor\'s book." — Irish Proverb',
    '"The best bridge between despair and hope is a good night\'s sleep." — E. Joseph Cossman',
    '"Sleep is the best meditation." — Dalai Lama',
    '"Your future depends on your dreams, so go to sleep." — Unknown',
  ];

  const insights = generateInsights();

  const handleTipsScroll = (direction: 'left' | 'right') => {
    const container = document.getElementById('tips-container');
    if (container) {
      const scrollAmount = 300;
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-4xl font-medium text-[#2D2235] mb-2" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
          What Your Sleep Says
        </h2>
        <p className="text-[#9B849E]">Personalized insights based on your sleep data</p>
      </div>

      {/* Sleep Score */}
      <div className="flex justify-center">
        <div className="relative w-48 h-48">
          <svg className="w-full h-full" viewBox="0 0 200 200">
            {/* Background circle */}
            <circle cx="100" cy="100" r="90" fill="none" stroke="#E8D5E5" strokeWidth="8" opacity="0.3" />

            {/* Score circle */}
            <circle
              cx="100"
              cy="100"
              r="90"
              fill="none"
              stroke="url(#scoreGradient)"
              strokeWidth="8"
              strokeDasharray={`${(sleepScore / 100) * 565} 565`}
              strokeLinecap="round"
              style={{ transition: 'stroke-dasharray 1.5s ease-out' }}
            />

            <defs>
              <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F4A8C7" />
                <stop offset="100%" stopColor="#A8C8F4" />
              </linearGradient>
            </defs>
          </svg>

          {/* Center content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-5xl font-medium text-[#2D2235]" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
              {sleepScore}
            </p>
            <p className="text-sm text-[#9B849E]">Sleep Score</p>
          </div>
        </div>
      </div>

      {/* Insights Cards */}
      <div className="space-y-4">
        {insights.map((insight, index) => (
          <div key={index} className="glass-card p-6 border-l-4 border-[#A8C8F4]">
            <div className="flex gap-4">
              <div className="text-3xl flex-shrink-0">{insight.icon}</div>
              <div className="flex-1">
                <h3 className="font-medium text-[#2D2235] mb-1">{insight.title}</h3>
                <p className="text-sm text-[#9B849E]">{insight.body}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Sleep Hygiene Tips Carousel */}
      <div className="glass-card p-6 md:p-8">
        <h3 className="text-xl font-medium text-[#2D2235] mb-6" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
          Sleep Hygiene Tips
        </h3>

        <div className="relative">
          <div
            id="tips-container"
            className="flex gap-4 overflow-x-auto scroll-smooth pb-2 scrollbar-hide"
            style={{ scrollBehavior: 'smooth' }}
          >
            {tips.map((tip, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-64 p-4 rounded-lg border border-[#E8D5E5]"
                style={{
                  background: index % 2 === 0 ? 'rgba(244, 168, 199, 0.1)' : 'rgba(168, 200, 244, 0.1)',
                }}
              >
                <p className="text-3xl mb-2">{tip.emoji}</p>
                <p className="font-medium text-[#2D2235] mb-1">{tip.title}</p>
                <p className="text-sm text-[#9B849E]">{tip.body}</p>
              </div>
            ))}
          </div>

          {/* Carousel Controls */}
          <button
            onClick={() => handleTipsScroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-all duration-300 text-[#2D2235]"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => handleTipsScroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 p-2 rounded-full bg-white shadow-md hover:shadow-lg transition-all duration-300 text-[#2D2235]"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Motivational Quote */}
      <div className="glass-card p-8 md:p-12 text-center">
        <p
          className="text-2xl md:text-3xl text-[#2D2235] mb-6"
          style={{
            fontFamily: 'Playfair Display, serif',
            fontStyle: 'italic',
            textShadow: '0 0 20px rgba(244, 168, 199, 0.2)',
          }}
        >
          {quotes[quoteIndex]}
        </p>

        <div className="flex items-center justify-center gap-3">
          {quotes.map((_, index) => (
            <button
              key={index}
              onClick={() => setQuoteIndex(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === quoteIndex ? 'bg-[#F4A8C7] w-8' : 'bg-[#E8D5E5]'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
