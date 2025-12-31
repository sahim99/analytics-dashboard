import React from 'react';

interface BadgeProps {
  label: string;
}

const Badge: React.FC<BadgeProps> = ({ label }) => (
  <div className="bg-white px-3 py-1.5 rounded-full text-[10px] font-bold text-gray-700 shadow-elevation flex items-center gap-1">
    {label}
  </div>
);

export default Badge;
