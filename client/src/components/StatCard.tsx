import React from 'react';

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  subtext: string;
}

export default function StatCard({ icon, label, value, subtext }: StatCardProps) {
  return (
    <div className="glass-card p-6 border-l-4 border-[#F4A8C7]">
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 p-3 rounded-lg bg-gradient-to-br from-[#F4A8C7]/10 to-[#A8C8F4]/10">
          {icon}
        </div>
        <div className="flex-1">
          <p className="text-sm text-[#9B849E] mb-1">{label}</p>
          <p className="text-3xl font-medium text-[#2D2235]" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            {value}
          </p>
          <p className="text-xs text-[#9B849E] mt-1">{subtext}</p>
        </div>
      </div>
    </div>
  );
}
