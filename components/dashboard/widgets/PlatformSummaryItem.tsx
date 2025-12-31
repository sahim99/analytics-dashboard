import React from 'react';

interface PlatformSummaryItemProps {
  logo: string;
  name: string;
  percent: string;
  value: string;
  color?: string;
}

const PlatformSummaryItem: React.FC<PlatformSummaryItemProps> = ({ logo, name, percent, value, color = "text-gray-300" }) => (
  <div className="p-3 bg-white/50 rounded-[18px] flex flex-col gap-1 border border-transparent hover:border-rose-100 transition-all cursor-pointer">
     <div className="flex items-center gap-2">
       <img src={logo} className="w-4 h-4 grayscale" />
       <span className="text-[10px] font-bold text-gray-700">{name}</span>
     </div>
     <div className="flex items-baseline justify-between">
       <span className="text-xs font-bold text-gray-700">{percent}</span>
       <span className={`text-[10px] font-bold ${color}`}>{value}</span>
     </div>
  </div>
);

export default PlatformSummaryItem;
