import { useSleepStore } from '@/hooks/useSleepStore';
import SleepRing from '@/components/SleepRing';
import StatCard from '@/components/StatCard';
import { Moon, TrendingUp, Flame } from 'lucide-react';

/**
 * Dashboard Section - Hero view with sleep ring and key metrics
 * 
 * Design: Sophisticated Wellness Elegance
 * - Large sleep ring as focal point (pink-to-blue gradient)
 * - Three stat cards below with glassmorphism style
 * - Greeting message with user's name
 * - Nudge card if no sleep logged today
 */
export default function Dashboard() {
  const {
    store,
    getLastNightSleep,
    getWeeklyAverage,
    getBestNightThisWeek,
    getStreak,
  } = useSleepStore();

  const lastNight = getLastNightSleep();
  const weeklyAvg = getWeeklyAverage();
  const bestNight = getBestNightThisWeek();
  const streak = getStreak();

  // Check if sleep was logged today
  const today = new Date().toISOString().split('T')[0];
  const loggedToday = lastNight && lastNight.date === today;

  return (
    <div className="space-y-8">
      {/* Greeting */}
      <div className="text-center md:text-left">
        <h2 className="text-4xl md:text-5xl font-medium text-[#2D2235] mb-2" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
          Good evening, {store.userName} 🌙
        </h2>
        <p className="text-[#9B849E]">
          {loggedToday ? "You've logged your sleep for today" : "How did you sleep last night?"}
        </p>
      </div>

      {/* Sleep Ring */}
      <div className="flex justify-center py-8">
        <SleepRing entry={lastNight} sleepGoal={store.sleepGoal} />
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          icon={<Moon size={24} className="text-[#F4A8C7]" />}
          label="Weekly Average"
          value={`${weeklyAvg}h`}
          subtext={`of ${store.sleepGoal}h goal`}
        />
        <StatCard
          icon={<TrendingUp size={24} className="text-[#A8C8F4]" />}
          label="Best Night"
          value={`${bestNight}h`}
          subtext="this week"
        />
        <StatCard
          icon={<Flame size={24} className="text-[#C8A8F4]" />}
          label="Streak"
          value={`${streak}${streak === 1 ? ' night' : ' nights'}`}
          subtext="7+ hours logged"
        />
      </div>

      {/* Nudge Card */}
      {!loggedToday && (
        <div className="glass-card p-6 md:p-8 border-l-4 border-[#F4A8C7]">
          <div className="flex items-start gap-4">
            <div className="text-3xl">🌙</div>
            <div className="flex-1">
              <h3 className="text-lg font-medium text-[#2D2235] mb-1">
                You haven't logged last night's sleep yet
              </h3>
              <p className="text-[#9B849E] text-sm mb-4">
                How did you sleep? Logging your sleep helps us understand your patterns and provide better insights.
              </p>
              <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#F4A8C7] to-[#A8C8F4] text-white text-sm font-medium transition-all duration-300 hover:shadow-lg">
                Log Sleep Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
