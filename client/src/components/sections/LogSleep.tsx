import { useState } from 'react';
import { useSleepStore } from '@/hooks/useSleepStore';
import { toast } from 'sonner';

/**
 * Log Sleep Section - Form for logging daily sleep
 * 
 * Design: Sophisticated Wellness Elegance
 * - Beautiful form card with glassmorphism
 * - Date picker, bedtime, wake time inputs
 * - Live duration calculation
 * - Quality slider with emoji labels
 * - Notes textarea
 * - Gradient submit button with shimmer effect
 */
export default function LogSleep() {
  const { addEntry } = useSleepStore();
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [bedtime, setBedtime] = useState('23:00');
  const [wakeTime, setWakeTime] = useState('07:00');
  const [quality, setQuality] = useState(3);
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Calculate duration
  const calculateDuration = () => {
    const bed = new Date(`2000-01-01 ${bedtime}`);
    const wake = new Date(`2000-01-01 ${wakeTime}`);

    let duration = (wake.getTime() - bed.getTime()) / (1000 * 60 * 60);

    // Handle overnight sleep (if wake time is before bed time)
    if (duration < 0) {
      duration += 24;
    }

    return Math.round(duration * 4) / 4; // Round to nearest 15 minutes
  };

  const duration = calculateDuration();
  const hours = Math.floor(duration);
  const minutes = Math.round((duration % 1) * 60);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      addEntry({
        date,
        bedtime,
        wakeTime,
        durationHours: duration,
        quality,
        notes,
      });

      toast.success('Logged! Sweet dreams. 🌙', {
        duration: 3000,
        position: 'top-right',
      });

      // Reset form
      setDate(new Date().toISOString().split('T')[0]);
      setBedtime('23:00');
      setWakeTime('07:00');
      setQuality(3);
      setNotes('');
    } catch (error) {
      toast.error('Failed to log sleep. Please try again.', {
        duration: 3000,
        position: 'top-right',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const qualityLabels = ['😴 Poor', '😕 Fair', '😐 Okay', '😊 Good', '😄 Great'];

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h2 className="text-4xl font-medium text-[#2D2235] mb-2" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
          Log Your Sleep
        </h2>
        <p className="text-[#9B849E]">Record your sleep details to help us understand your patterns</p>
      </div>

      <form onSubmit={handleSubmit} className="glass-card p-8 space-y-6">
        {/* Date Picker */}
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-[#2D2235] mb-2">
            Date
          </label>
          <input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-[#E8D5E5] bg-white text-[#2D2235] focus:outline-none focus:ring-2 focus:ring-[#F4A8C7] focus:border-transparent transition-all duration-300"
          />
        </div>

        {/* Bedtime and Wake Time */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="bedtime" className="block text-sm font-medium text-[#2D2235] mb-2">
              🌙 Bedtime
            </label>
            <input
              id="bedtime"
              type="time"
              value={bedtime}
              onChange={(e) => setBedtime(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-[#E8D5E5] bg-white text-[#2D2235] focus:outline-none focus:ring-2 focus:ring-[#F4A8C7] focus:border-transparent transition-all duration-300"
            />
          </div>
          <div>
            <label htmlFor="wakeTime" className="block text-sm font-medium text-[#2D2235] mb-2">
              ☀️ Wake Time
            </label>
            <input
              id="wakeTime"
              type="time"
              value={wakeTime}
              onChange={(e) => setWakeTime(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-[#E8D5E5] bg-white text-[#2D2235] focus:outline-none focus:ring-2 focus:ring-[#F4A8C7] focus:border-transparent transition-all duration-300"
            />
          </div>
        </div>

        {/* Duration Display */}
        <div className="flex items-center justify-center p-4 rounded-lg bg-gradient-to-r from-[#F4A8C7]/10 to-[#A8C8F4]/10 border border-[#E8D5E5]">
          <div className="text-center">
            <p className="text-sm text-[#9B849E] mb-1">Sleep Duration</p>
            <p className="text-3xl font-medium text-[#2D2235]" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
              That's {hours}h {minutes}m of sleep
            </p>
          </div>
        </div>

        {/* Quality Slider */}
        <div>
          <label htmlFor="quality" className="block text-sm font-medium text-[#2D2235] mb-4">
            Sleep Quality
          </label>
          <div className="flex items-center gap-4">
            <span className="text-xs text-[#9B849E] w-12">Poor</span>
            <input
              id="quality"
              type="range"
              min="1"
              max="5"
              value={quality}
              onChange={(e) => setQuality(parseInt(e.target.value))}
              className="flex-1 h-2 bg-gradient-to-r from-[#F4A8C7] to-[#A8C8F4] rounded-lg appearance-none cursor-pointer accent-[#F4A8C7]"
              style={{
                WebkitAppearance: 'none',
                background: `linear-gradient(to right, #F4A8C7 0%, #C8A8F4 50%, #A8C8F4 100%)`,
              }}
            />
            <span className="text-xs text-[#9B849E] w-12 text-right">Great</span>
          </div>
          <p className="text-center text-sm text-[#2D2235] font-medium mt-3">
            {qualityLabels[quality - 1]}
          </p>
        </div>

        {/* Notes */}
        <div>
          <label htmlFor="notes" className="block text-sm font-medium text-[#2D2235] mb-2">
            Notes (Optional)
          </label>
          <textarea
            id="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Anything on your mind tonight?"
            rows={4}
            className="w-full px-4 py-3 rounded-lg border border-[#E8D5E5] bg-white text-[#2D2235] placeholder-[#9B849E] focus:outline-none focus:ring-2 focus:ring-[#F4A8C7] focus:border-transparent transition-all duration-300 resize-none"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 rounded-lg bg-gradient-to-r from-[#F4A8C7] to-[#A8C8F4] text-white font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-[#F4A8C7]/30"
        >
          {isSubmitting ? 'Saving...' : "Save Tonight's Sleep ✨"}
        </button>
      </form>
    </div>
  );
}
