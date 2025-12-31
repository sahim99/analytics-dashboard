import React from 'react';
import { ChevronDown, Star } from 'lucide-react';

interface SummaryCardProps {
  title: string;
  value: string;
  subtitle: string;
  image?: string;
  dark?: boolean;
}

const SummaryCard: React.FC<SummaryCardProps> = ({ title, value, subtitle, image, dark }) => (
  <div className={`w-[128px] p-[16px] rounded-[18px] flex flex-col gap-1 border ${dark ? 'bg-[#141414] text-white border-black' : 'bg-white text-gray-900 border-subtle'}`}>
    <div className="flex justify-between items-center mb-1">
      <span className={`text-[10px] font-bold uppercase ${dark ? 'text-gray-400' : 'text-gray-400'}`}>{title}</span>
      {dark ? <Star size={12} className="text-gray-400" /> : <ChevronDown size={14} className="text-gray-400" />}
    </div>
    <span className="text-xl font-bold">{value}</span>
    <div className="mt-auto flex items-center gap-2">
      {image ? <img src={image} className="w-5 h-5 rounded-full" /> : <div className="w-5 h-5 bg-gray-600 rounded-full"></div>}
      <span className="text-xs font-bold">{subtitle}</span>
      <div className={`ml-auto p-1 rounded-md ${dark ? 'bg-white/10' : 'bg-gray-100'}`}>
        <ChevronDown size={10} className="-rotate-90" />
      </div>
    </div>
  </div>
);

export default SummaryCard;
