import React from 'react';
import { ChevronDown } from 'lucide-react';
import PlatformBar from '../../common/PlatformBar';

const PlatformValueWidget: React.FC = () => {
  return (
    <div className="col-span-6 bg-white rounded-[28px] shadow-elevation overflow-visible flex flex-col relative h-full">
      <div className="p-[16px] pb-2">
        <div className="flex items-center justify-between mb-4">
           <div className="flex gap-4">
             <div className="w-10 h-10 bg-[#F26B7A] rounded-full flex items-center justify-center text-white">
               <div className="w-6 h-6 border-[3px] border-white rounded-full"></div>
             </div>
             <div>
               <span className="text-xs text-gray-400 block font-medium">Platform value</span>
               <div className="flex items-center gap-1 cursor-pointer group">
                 <span className="text-sm font-bold text-gray-700">Dribbble</span>
                 <ChevronDown size={14} className="text-gray-400 group-hover:text-gray-600" />
               </div>
             </div>
           </div>
           <div className="flex bg-gray-50/80 p-1.5 rounded-xl gap-1">
             <button className="px-4 py-1.5 bg-[#141414] text-white rounded-lg text-xs font-bold shadow-elevation">Revenue</button>
             <button className="px-4 py-1.5 text-gray-500 text-xs font-bold hover:text-gray-900 transition-colors">Leads</button>
             <button className="px-4 py-1.5 text-gray-500 text-xs font-bold hover:text-gray-900 transition-colors">W/L</button>
           </div>
        </div>
      </div>
      <div className="flex-1 flex px-6 pb-2 gap-6 items-end">
        {/* Red Stats Card */}
        <div className="w-[180px] bg-[#F26B7A] rounded-[24px] px-6 py-5 flex flex-col text-white relative overflow-hidden shrink-0 h-[120px] mb-2">
           <div className="absolute left-6 top-1/2 -translate-y-1/2 opacity-20 text-[40px] font-bold [writing-mode:vertical-lr] rotate-180 whitespace-nowrap tracking-wider select-none">
             AVERAGE MONTHLY
           </div>
           <div className="flex flex-col justify-between h-full relative z-10 pl-8">
              <div>
                <span className="text-[11px] font-medium opacity-80 mb-1 block">Revenue</span>
                <span className="block font-bold text-2xl">$18,552</span>
              </div>
              <div>
                <span className="text-[11px] font-medium opacity-80 mb-1 block">Leads</span>
                <span className="block font-bold text-xl">373 <span className="text-xs font-medium opacity-80 ml-1">97/276</span></span>
              </div>
              <div>
                <span className="text-[11px] font-medium opacity-80 mb-1 block">Win/lose</span>
                <span className="block font-bold text-xl">16% <span className="text-xs font-medium opacity-80 ml-1">51/318</span></span>
              </div>
           </div>
        </div>

        {/* Chart Area */}
        <div className="flex-1 relative mt-8">
           {/* Grid Lines & Y-Axis Labels */}
           <div className="absolute inset-0 flex flex-col justify-between pointer-events-none z-0">
              {/* Grid Lines */}
              <div className="border-b border-subtle w-full h-0"></div>
              <div className="border-b border-subtle w-full h-0"></div>
              <div className="border-b border-subtle w-full h-0"></div>
              <div className="border-b border-subtle w-full h-0"></div>

              {/* Y-Axis Labels */}
              <div className="absolute right-0 top-[-6px] bottom-[-6px] flex flex-col justify-between text-[10px] font-bold text-gray-300 items-end">
                <span>$14,500</span>
                <span>$11,000</span>
                <span>$7,500</span>
                <span>$4,000</span>
              </div>
           </div>

           <div className="flex gap-[24px] justify-center items-end h-[90%] px-4 pb-0 relative z-10 pr-12">
             <PlatformBar value="$6,901" label="Sep" height="40%" avatars={['https://picsum.photos/32/32?random=20']} />
             <PlatformBar value="$11,035" label="Oct" height="85%" avatars={['https://picsum.photos/32/32?random=22']} active />
             <PlatformBar value="$9,288" label="Nov" height="60%" avatars={['https://picsum.photos/32/32?random=25']} active />
           </div>
        </div>
      </div>
    </div>
  );
};

export default PlatformValueWidget;
