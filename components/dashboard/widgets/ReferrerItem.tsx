import React from 'react';

interface ReferrerItemProps {
  icon: string;
  name: string;
  value: string;
  percent: string;
}

const ReferrerItem: React.FC<ReferrerItemProps> = ({ icon, name, value, percent }) => (
  <div className="flex items-center gap-4 group cursor-pointer">
    <div className="w-10 h-10 bg-white rounded-[18px] shadow-elevation flex items-center justify-center border border-subtle">
      <img src={icon} className="w-6 h-6 grayscale group-hover:grayscale-0 transition-all" />
    </div>
    <div className="flex-1">
      <span className="text-xs text-gray-400 block mb-0.5">{name}</span>
      <span className="text-sm font-bold text-gray-700">{value}</span>
    </div>
    <span className="text-xs font-bold text-gray-400 bg-white px-2 py-1 rounded-full shadow-elevation">{percent}</span>
  </div>
);

export default ReferrerItem;
