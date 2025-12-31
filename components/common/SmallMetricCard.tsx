import React from 'react';
import { ChevronDown } from 'lucide-react';

interface SmallMetricCardProps {
  title: string;
  value: string;
  trend: string;
  highlight?: boolean;
}

const SmallMetricCard: React.FC<SmallMetricCardProps> = ({ title, value, trend, highlight }) => (
  <div className={`w-[72px] p-[16px] rounded-[18px] border ${highlight ? 'border-[#F26B7A] bg-[#FFF0F3]' : 'border-subtle bg-white'} flex flex-col items-center gap-1`}>
    <span className="text-[10px] font-bold text-gray-400 uppercase">{title}</span>
    <span className={`text-sm font-bold px-2 py-0.5 rounded-full ${highlight ? 'bg-[#F26B7A] text-white' : 'bg-gray-100 text-gray-400'}`}>{value}</span>
    <span className={`text-[10px] font-bold flex items-center gap-0.5 ${trend.includes('+') ? 'text-[#F26B7A]' : 'text-gray-400'}`}>
      <ChevronDown size={8} className={trend.includes('+') ? 'rotate-180' : ''} /> {trend.replace(/[+-]/, '')}
    </span>
  </div>
);

export default SmallMetricCard;
