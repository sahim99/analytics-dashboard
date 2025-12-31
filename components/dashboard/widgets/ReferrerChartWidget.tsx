import React from 'react';
import { BarChart3, ChevronDown, Menu } from 'lucide-react';
import ChartBar from '../../common/ChartBar';

const ReferrerChartWidget: React.FC = () => {
  return (
    <div className="col-span-3 bg-white p-[24px] rounded-[28px] shadow-elevation flex flex-col transition-all duration-300 h-[360px] self-start">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-1 cursor-pointer hover:bg-gray-50 p-1.5 rounded-lg transition-colors">
          <BarChart3 size={18} className="text-gray-500" />
          <ChevronDown size={14} className="text-gray-400" />
        </div>
        <button className="flex items-center gap-2 bg-white px-4 py-2 rounded-full text-xs font-bold text-gray-700 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-md transition-all">
          Filters <Menu size={14} className="text-gray-400" />
        </button>
      </div>
      <div className="flex-1 flex items-end justify-between gap-4">
         <ChartBar height="55%" logo="https://www.vectorlogo.zone/logos/behance/behance-icon.svg" striped />
         <ChartBar height="85%" logo="https://www.vectorlogo.zone/logos/dribbble/dribbble-icon.svg" label="Dribbble" />
         <ChartBar height="45%" logo="https://www.vectorlogo.zone/logos/google/google-icon.svg" />
         <ChartBar height="35%" logo="https://www.vectorlogo.zone/logos/instagram/instagram-icon.svg" />
         <ChartBar height="70%" logo="https://img.icons8.com/ios/50/shopping-bag--v1.png" striped logoSize="w-5" />
      </div>
      <div className="mt-4 px-1">
         <span className="text-[11px] text-gray-400 block font-medium uppercase tracking-wide mb-0.5">Deals amount</span>
         <div className="flex items-center gap-1 cursor-pointer group">
           <span className="text-sm font-bold text-gray-700">by referrer category</span>
           <ChevronDown size={14} className="text-gray-400 group-hover:text-gray-600 transition-colors" />
         </div>
      </div>
    </div>
  );
};

export default ReferrerChartWidget;
