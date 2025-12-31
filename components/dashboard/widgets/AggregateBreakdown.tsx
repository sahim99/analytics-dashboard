import React from 'react';
import { UserMetrics } from '../../../data/user-data';

interface AggregateBreakdownProps {
  metrics: UserMetrics;
}

const AggregateBreakdown: React.FC<AggregateBreakdownProps> = ({ metrics }) => {
  return (
    <div className="bg-white p-[24px] rounded-3xl flex items-center gap-6 shadow-elevation transition-all duration-500 mb-4">
      <div className="flex items-center gap-3 w-[180px]">
        <img src={metrics.avatar || "https://picsum.photos/32/32?random=2"} className="w-8 h-8 rounded-full border-2 border-white" />
        <div className="flex flex-col">
          <span className="text-[10px] text-gray-400 font-bold uppercase">{metrics.name}</span>
          <span className="text-sm font-bold tabular-nums">{metrics.revenueStr}</span>
        </div>
      </div>
      <div className="flex-1 h-3 flex overflow-hidden rounded-full">
        <div className="bg-[#F26B7A] h-full transition-all duration-500 ease-out" style={{ width: `${metrics.platformData.dribbble.percent}%` }}></div>
        <div className="bg-[#7CA8F9] h-full transition-all duration-500 ease-out" style={{ width: `${metrics.platformData.instagram.percent}%` }}></div>
        <div className="bg-[#F5C78A] h-full transition-all duration-500 ease-out" style={{ width: `${metrics.platformData.google.percent}%` }}></div>
        <div className="bg-gray-300 h-full transition-all duration-500 ease-out" style={{ width: `${metrics.platformData.other.percent}%` }}></div>
      </div>
      <div className="flex items-center gap-8 pr-4">
         <div className="flex flex-col items-end">
           <span className="text-[10px] text-gray-400 font-bold tabular-nums">{metrics.platformData.dribbble.percent}%</span>
           <div className="flex items-center gap-2">
             <img src="https://picsum.photos/32/32?random=3" className="w-5 h-5 rounded-full" />
             <span className="text-xs font-bold tabular-nums">$156,841</span>
             <span className="text-[10px] text-gray-400 font-bold">29.65%</span>
           </div>
         </div>
         <button className="bg-[#141414] text-white text-xs font-bold px-6 py-2 rounded-xl hover:bg-gray-800 transition-colors">Details</button>
      </div>
    </div>
  );
};

export default AggregateBreakdown;
