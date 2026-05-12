import { useSleepStore } from '@/hooks/useSleepStore';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart, Area } from 'recharts';
import { Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { useState } from 'react';

/**
 * History Section - Sleep history with charts and log entries
 * 
 * Design: Sophisticated Wellness Elegance
 * - 7-day bar chart with pink-to-blue gradient
 * - 30-day line chart with smooth curve
 * - History table/card list with delete functionality
 */
export default function History() {
  const { store, deleteEntry, getEntriesForDateRange } = useSleepStore();
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  // Get 7-day data
  const getLast7DaysData = () => {
    const data = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const entry = store.entries.find((e) => e.date === dateStr);

      data.push({
        date: date.toLocaleDateString('en-US', { weekday: 'short' }),
        hours: entry?.durationHours || 0,
        quality: entry?.quality || 0,
      });
    }
    return data;
  };

  // Get 30-day data
  const getLast30DaysData = () => {
    const data = [];
    for (let i = 29; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toISOString().split('T')[0];
      const entry = store.entries.find((e) => e.date === dateStr);

      data.push({
        date: date.getDate(),
        hours: entry?.durationHours || 0,
      });
    }
    return data;
  };

  const last7Days = getLast7DaysData();
  const last30Days = getLast30DaysData();
  const sortedEntries = [...store.entries].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const handleDelete = (id: string) => {
    deleteEntry(id);
    setDeleteConfirm(null);
    toast.success('Sleep entry deleted', {
      duration: 2000,
      position: 'top-right',
    });
  };

  const renderStars = (quality: number) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <span key={i} className={i < quality ? 'text-[#F4A8C7]' : 'text-[#E8D5E5]'}>
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-4xl font-medium text-[#2D2235] mb-2" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
          Your Sleep Story
        </h2>
        <p className="text-[#9B849E]">Track your sleep patterns over time</p>
      </div>

      {/* 7-Day Bar Chart */}
      <div className="glass-card p-6 md:p-8">
        <h3 className="text-xl font-medium text-[#2D2235] mb-6" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
          Last 7 Days
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={last7Days}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E8D5E5" />
            <XAxis dataKey="date" stroke="#9B849E" />
            <YAxis stroke="#9B849E" label={{ value: 'Hours', angle: -90, position: 'insideLeft' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E8D5E5',
                borderRadius: '8px',
              }}
              formatter={(value) => [`${value}h`, 'Sleep']}
            />
            <Bar dataKey="hours" fill="#F4A8C7" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <div className="flex items-center justify-center gap-2 mt-4 text-sm text-[#9B849E]">
          <div className="w-3 h-3 rounded-sm bg-[#F4A8C7]" />
          <span>Goal: {store.sleepGoal} hours</span>
        </div>
      </div>

      {/* 30-Day Line Chart */}
      <div className="glass-card p-6 md:p-8">
        <h3 className="text-xl font-medium text-[#2D2235] mb-6" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
          Last 30 Days Trend
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <ComposedChart data={last30Days}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E8D5E5" />
            <XAxis dataKey="date" stroke="#9B849E" />
            <YAxis stroke="#9B849E" label={{ value: 'Hours', angle: -90, position: 'insideLeft' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E8D5E5',
                borderRadius: '8px',
              }}
              formatter={(value) => [`${value}h`, 'Sleep']}
            />
            <Area type="monotone" dataKey="hours" fill="#F4A8C7" stroke="#F4A8C7" fillOpacity={0.2} />
            <Line type="monotone" dataKey="hours" stroke="#F4A8C7" strokeWidth={2} dot={false} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Entries */}
      <div className="glass-card p-6 md:p-8">
        <h3 className="text-xl font-medium text-[#2D2235] mb-6" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
          Recent Logs
        </h3>

        {sortedEntries.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-[#9B849E]">No sleep logs yet. Start logging to see your history!</p>
          </div>
        ) : (
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {sortedEntries.map((entry) => (
              <div key={entry.id} className="p-4 rounded-lg border border-[#E8D5E5] hover:bg-[#F9EEF5]/50 transition-colors duration-300">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <p className="font-medium text-[#2D2235]">
                        {new Date(entry.date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                      </p>
                      <p className="text-sm text-[#F4A8C7] font-medium">
                        {Math.floor(entry.durationHours)}h {Math.round((entry.durationHours % 1) * 60)}m
                      </p>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      {renderStars(entry.quality)}
                    </div>
                    {entry.notes && (
                      <p className="text-sm text-[#9B849E] italic">{entry.notes}</p>
                    )}
                  </div>
                  <button
                    onClick={() => setDeleteConfirm(entry.id)}
                    className="flex-shrink-0 p-2 rounded-lg hover:bg-red-50 text-[#9B849E] hover:text-red-500 transition-colors duration-300"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                {/* Delete Confirmation */}
                {deleteConfirm === entry.id && (
                  <div className="mt-3 p-3 bg-red-50 rounded-lg border border-red-200 flex items-center justify-between">
                    <p className="text-sm text-red-700">Delete this entry?</p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setDeleteConfirm(null)}
                        className="px-3 py-1 text-xs rounded-lg border border-red-200 text-red-700 hover:bg-red-100 transition-colors"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => handleDelete(entry.id)}
                        className="px-3 py-1 text-xs rounded-lg bg-red-500 text-white hover:bg-red-600 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
