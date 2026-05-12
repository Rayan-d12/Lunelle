import { useState } from 'react';
import { useSleepStore } from '@/hooks/useSleepStore';
import { toast } from 'sonner';

/**
 * Settings Section - User preferences and data management
 * 
 * Design: Sophisticated Wellness Elegance
 * - Edit user name
 * - Sleep goal selector
 * - Dark mode toggle (optional)
 * - Reset data with confirmation
 */
export default function Settings() {
  const { store, setUserName, setSleepGoal, resetData } = useSleepStore();
  const [isEditingName, setIsEditingName] = useState(false);
  const [newName, setNewName] = useState(store.userName);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleNameSave = () => {
    if (newName.trim()) {
      setUserName(newName.trim());
      setIsEditingName(false);
      toast.success('Name updated!', {
        duration: 2000,
        position: 'top-right',
      });
    }
  };

  const handleResetData = () => {
    resetData();
    setShowResetConfirm(false);
    toast.success('All data has been reset', {
      duration: 2000,
      position: 'top-right',
    });
  };

  const sleepGoalOptions = [7, 7.5, 8, 8.5, 9];

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h2 className="text-4xl font-medium text-[#2D2235] mb-2" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
          Settings
        </h2>
        <p className="text-[#9B849E]">Customize your Lunelle experience</p>
      </div>

      {/* Profile Section */}
      <div className="glass-card p-8 space-y-6">
        <h3 className="text-xl font-medium text-[#2D2235]" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
          Profile
        </h3>

        {/* Name Setting */}
        <div>
          <label className="block text-sm font-medium text-[#2D2235] mb-3">Your Name</label>
          {isEditingName ? (
            <div className="flex gap-3">
              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="flex-1 px-4 py-2 rounded-lg border border-[#E8D5E5] bg-white text-[#2D2235] focus:outline-none focus:ring-2 focus:ring-[#F4A8C7] focus:border-transparent transition-all duration-300"
                autoFocus
              />
              <button
                onClick={handleNameSave}
                className="px-4 py-2 rounded-lg bg-[#F4A8C7] text-white font-medium hover:shadow-lg transition-all duration-300"
              >
                Save
              </button>
              <button
                onClick={() => {
                  setIsEditingName(false);
                  setNewName(store.userName);
                }}
                className="px-4 py-2 rounded-lg border border-[#E8D5E5] text-[#2D2235] hover:bg-[#F9EEF5] transition-all duration-300"
              >
                Cancel
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between p-4 rounded-lg bg-[#F9EEF5] border border-[#E8D5E5]">
              <p className="text-[#2D2235] font-medium">{store.userName}</p>
              <button
                onClick={() => setIsEditingName(true)}
                className="px-4 py-2 rounded-lg border border-[#E8D5E5] text-[#2D2235] hover:bg-white transition-all duration-300"
              >
                Edit
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Sleep Goals Section */}
      <div className="glass-card p-8 space-y-6">
        <h3 className="text-xl font-medium text-[#2D2235]" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
          Sleep Goals
        </h3>

        {/* Sleep Goal Setting */}
        <div>
          <label className="block text-sm font-medium text-[#2D2235] mb-3">Target Sleep Duration</label>
          <div className="grid grid-cols-5 gap-3">
            {sleepGoalOptions.map((goal) => (
              <button
                key={goal}
                onClick={() => {
                  setSleepGoal(goal);
                  toast.success(`Sleep goal set to ${goal} hours`, {
                    duration: 2000,
                    position: 'top-right',
                  });
                }}
                className={`py-3 rounded-lg font-medium transition-all duration-300 ${
                  store.sleepGoal === goal
                    ? 'bg-gradient-to-r from-[#F4A8C7] to-[#A8C8F4] text-white shadow-lg'
                    : 'bg-[#F9EEF5] text-[#2D2235] border border-[#E8D5E5] hover:border-[#F4A8C7]'
                }`}
              >
                {goal}h
              </button>
            ))}
          </div>
          <p className="text-sm text-[#9B849E] mt-3">
            Most adults need 7-9 hours of sleep per night for optimal health.
          </p>
        </div>
      </div>

      {/* Data Management Section */}
      <div className="glass-card p-8 space-y-6">
        <h3 className="text-xl font-medium text-[#2D2235]" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
          Data Management
        </h3>

        <div>
          <p className="text-sm text-[#9B849E] mb-4">
            Your sleep data is stored locally on your device. You can reset all data at any time.
          </p>

          {showResetConfirm ? (
            <div className="p-4 rounded-lg bg-red-50 border border-red-200">
              <p className="text-sm text-red-700 font-medium mb-3">
                Are you sure you want to delete all sleep data? This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={handleResetData}
                  className="px-4 py-2 rounded-lg bg-red-500 text-white font-medium hover:bg-red-600 transition-all duration-300"
                >
                  Yes, Delete All Data
                </button>
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="px-4 py-2 rounded-lg border border-red-200 text-red-700 hover:bg-red-50 transition-all duration-300"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowResetConfirm(true)}
              className="w-full px-4 py-3 rounded-lg border border-red-300 text-red-600 font-medium hover:bg-red-50 transition-all duration-300"
            >
              Reset All Data
            </button>
          )}
        </div>
      </div>

      {/* About Section */}
      <div className="glass-card p-8 space-y-4">
        <h3 className="text-xl font-medium text-[#2D2235]" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
          About Lunelle
        </h3>
        <div className="space-y-3 text-sm text-[#9B849E]">
          <p>
            Lunelle is your personal sleep companion, designed to help you understand and improve your sleep patterns.
          </p>
          <p>
            All your data is stored locally on your device. We don't collect or share your sleep information.
          </p>
          <p>
            Sleep well, live better. 🌙
          </p>
        </div>
      </div>
    </div>
  );
}
