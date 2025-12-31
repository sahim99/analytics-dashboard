import React from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import SummaryCard from '../../common/SummaryCard';
import SmallMetricCard from '../../common/SmallMetricCard';
import { UserMetrics } from '../../../data/user-data';

interface RevenueOverviewProps {
  metrics: UserMetrics;
}

const RevenueOverview: React.FC<RevenueOverviewProps> = ({ metrics }) => {
  return (
    <div className="flex gap-8 items-start mb-4">
      <div className="w-[480px]">
        <span className="text-lg font-bold text-gray-700">Revenue</span>
        <div className="flex items-baseline gap-4 mt-2">
          <span className="text-[42px] font-bold text-gray-900 transition-all duration-300 tabular-nums">{metrics.revenueStr}</span>
          <span className="flex items-center gap-1 bg-[#F26B7A] text-white text-[12px] font-bold px-3 py-1 rounded-full">
            <ArrowUpRight size={12} /> 7.9%
          </span>
          <span className="bg-rose-100 text-[#F26B7A] text-[12px] font-bold px-2 py-0.5 rounded-full border border-rose-200">
            $27,335.09
          </span>
        </div>
        <div className="flex items-center gap-2 mt-2 cursor-pointer group">
          <span className="text-xs text-gray-400">vs prev. $501,641.73</span>
          <span className="text-xs text-gray-500 font-medium">Jun 1 - Aug 31, 2023</span>
          <ChevronDown size={14} className="text-gray-400 group-hover:text-gray-600" />
        </div>
      </div>

      <div className="w-[520px] flex gap-3">
         <SummaryCard 
           title="Top sales" 
           value="72" 
           subtitle="Mikasa" 
           image="https://picsum.photos/32/32?random=5" 
         />
         <SummaryCard 
           title="Best deal" 
           value="$42,300" 
           subtitle="Rolf Inc." 
           dark
         />
         <SmallMetricCard title="Deals" value={`${metrics.leads}`} trend="-5" />
         <SmallMetricCard title="Value" value="528k" trend="+7.9%" highlight />
         <SmallMetricCard title="Win rate" value={`${metrics.winRate}%`} trend="+1.2%" />
      </div>
    </div>
  );
};

export default RevenueOverview;
