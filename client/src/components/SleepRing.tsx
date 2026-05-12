import { useState, useEffect } from 'react';
import { SleepEntry } from '@/hooks/useSleepStore';

interface SleepRingProps {
  entry: SleepEntry | null;
  sleepGoal: number;
}

export default function SleepRing({ entry, sleepGoal }: SleepRingProps) {
  const [displayHours, setDisplayHours] = useState(0);
  const [displayMinutes, setDisplayMinutes] = useState(0);

  const hours = entry?.durationHours || 0;
  const minutes = Math.round((hours % 1) * 60);
  const wholeHours = Math.floor(hours);

  // Animate number count-up
  useEffect(() => {
    let animationFrame: number;
    let currentHours = 0;
    let currentMinutes = 0;
    const startTime = Date.now();
    const duration = 1500; // 1.5 seconds

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);

      currentHours = Math.floor(wholeHours * progress);
      currentMinutes = Math.floor(minutes * progress);

      setDisplayHours(currentHours);
      setDisplayMinutes(currentMinutes);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [wholeHours, minutes]);

  const percentage = Math.min((hours / sleepGoal) * 100, 100);
  const circumference = 2 * Math.PI * 90;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  // Determine ring color based on sleep amount
  let ringColor = '#F4A8C7'; // Default pink
  let message = 'Keep it up!';

  if (hours < 6) {
    ringColor = '#A8C8F4'; // Blue
    message = "That's not much rest 💙 Try to get to bed earlier tonight.";
  } else if (hours >= sleepGoal) {
    ringColor = '#F4A8C7'; // Pink
    message = "Wonderful! You're glowing 🌸";
  }

  return (
    <div className="flex flex-col items-center gap-8">
      {/* Sleep Ring */}
      <div className="relative w-64 h-64">
        <svg
          className="w-full h-full transform -rotate-90"
          viewBox="0 0 200 200"
        >
          {/* Background circle */}
          <circle
            cx="100"
            cy="100"
            r="90"
            fill="none"
            stroke="#E8D5E5"
            strokeWidth="8"
            opacity="0.3"
          />

          {/* Animated progress ring */}
          <circle
            cx="100"
            cy="100"
            r="90"
            fill="none"
            stroke={ringColor}
            strokeWidth="8"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{
              transition: 'stroke-dashoffset 1.5s ease-out',
            }}
          />
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-5xl font-medium text-[#2D2235]" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            {displayHours}h {displayMinutes}m
          </div>
          <div className="text-sm text-[#9B849E] mt-2">Last night</div>
        </div>
      </div>

      {/* Message */}
      <div className="text-center">
        <p className="text-[#2D2235] font-medium mb-2">
          {entry ? message : 'No sleep logged yet'}
        </p>
        <p className="text-sm text-[#9B849E]">
          Goal: {sleepGoal} hours per night
        </p>
      </div>
    </div>
  );
}
