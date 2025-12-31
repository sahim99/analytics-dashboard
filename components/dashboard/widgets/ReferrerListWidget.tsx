import React from 'react';
import { Menu, ChevronDown } from 'lucide-react';
import ReferrerItem from './ReferrerItem';
import { UserMetrics } from '../../../data/user-data';

interface ReferrerListWidgetProps {
  metrics: UserMetrics;
}

const ReferrerListWidget: React.FC<ReferrerListWidgetProps> = ({ metrics }) => {
  return (
    <div className="col-span-3 bg-white p-[24px] rounded-[28px] shadow-elevation transition-all duration-300 h-[360px] self-start flex flex-col justify-between">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1 cursor-pointer">
          <Menu size={16} className="text-gray-400" />
          <ChevronDown size={14} className="text-gray-400" />
        </div>
        <button className="flex items-center gap-2 bg-white px-3 py-1 rounded-full text-xs font-bold shadow-elevation hover:shadow-md transition-all">
          Filters <Menu size={14} />
        </button>
      </div>
      <div className="flex flex-col gap-4 flex-1 justify-center">
        <ReferrerItem 
            icon="https://www.vectorlogo.zone/logos/dribbble/dribbble-icon.svg" 
            name="Dribbble" 
            value={`$${metrics.platformData.dribbble.value.toLocaleString()}`} 
            percent={`${metrics.platformData.dribbble.percent}%`} 
        />
        <ReferrerItem 
            icon="https://www.vectorlogo.zone/logos/instagram/instagram-icon.svg" 
            name="Instagram" 
            value={`$${metrics.platformData.instagram.value.toLocaleString()}`} 
            percent={`${metrics.platformData.instagram.percent}%`} 
        />
        <ReferrerItem 
            icon="https://www.vectorlogo.zone/logos/behance/behance-icon.svg" 
            name="Behance" 
            value={`$${metrics.platformData.other.value.toLocaleString()}`} 
            percent={`${metrics.platformData.other.percent}%`} 
        />
        <ReferrerItem 
            icon="https://www.vectorlogo.zone/logos/google/google-icon.svg" 
            name="Google" 
            value={`$${metrics.platformData.google.value.toLocaleString()}`} 
            percent={`${metrics.platformData.google.percent}%`} 
        />
      </div>
    </div>
  );
};

export default ReferrerListWidget;
