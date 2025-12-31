import React from 'react';
import { ChevronDown } from 'lucide-react';
import { UserMetrics } from '../../../data/user-data';

interface SalesPersonRowProps {
  user: UserMetrics;
  onClick: () => void;
  isSelected: boolean;
  expanded?: boolean;
}

const SalesPersonRow: React.FC<SalesPersonRowProps> = ({ user, onClick, isSelected, expanded }) => (
  <div 
    onClick={onClick}
    className={`flex items-center gap-4 px-2 h-[52px] cursor-pointer transition-all duration-200 rounded-xl ${isSelected ? 'bg-rose-50 ring-1 ring-rose-200' : 'hover:bg-gray-50'}`}
  >
    <img src={user.avatar} className="w-8 h-8 rounded-full border border-white shadow-elevation" />
    <span className="w-[120px] text-xs font-bold text-gray-700">{user.name}</span>
    <span className="flex-1 text-xs font-bold text-gray-700">{user.revenueStr}</span>
    <div className="w-20 flex items-center gap-1.5">
       <span className={`${isSelected ? 'bg-rose-500' : 'bg-[#141414]'} text-white text-[10px] px-1.5 py-0.5 rounded-full transition-colors`}>{user.leadTag}</span>
       <span className="text-xs font-bold text-gray-700">{user.leads}</span>
    </div>
    <span className="w-16 text-xs font-bold text-gray-700">{user.kpi}</span>
    <div className="w-16 flex items-center gap-1.5">
       <span className="text-xs font-bold text-gray-700">{user.winRate}%</span>
       <span className={`${isSelected ? 'bg-rose-500' : 'bg-[#141414]'} text-white text-[10px] px-1.5 py-0.5 rounded-full transition-colors`}>{user.wlTag}</span>
    </div>
    <span className="w-4 text-xs font-bold text-gray-700">33</span>
    {expanded ? <ChevronDown size={14} className="text-[#F26B7A] bg-rose-200 p-0.5 rounded-md" /> : null}
  </div>
);

export default SalesPersonRow;
