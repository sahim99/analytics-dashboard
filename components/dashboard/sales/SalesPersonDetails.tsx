import React from 'react';
import { ChevronDown, ArrowUpRight } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { UserMetrics } from '../../../data/user-data';
import Badge from '../../common/Badge';

interface SalesPersonDetailsProps {
  user: UserMetrics;
}

const SalesPersonDetails: React.FC<SalesPersonDetailsProps> = ({ user }) => {
  return (
    <div className="animate-in fade-in slide-in-from-top-4 duration-500">
      <div className="flex items-center justify-between mt-6 px-12 mb-8 gap-6 h-[56px]">
        {/* Left Group: Avatar & Aggregate Info */}
        <div className="flex items-center gap-4 shrink-0 w-[200px]">
            <img src={user.img} className="w-10 h-10 rounded-full object-cover grayscale" />
            <div>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-0.5">AGGREGATE</span>
              <span className="text-xl font-bold text-gray-900 block leading-none tabular-nums tracking-tight">$528,976.82</span>
            </div>
        </div>

        {/* Middle: Breakdown Bar - Layout Stable */}
        <div className="flex-1 max-w-[520px] h-[12px] bg-[#F1F2F4] rounded-full flex overflow-hidden relative">
           {/* Dribbble Segment */}
           <div className="h-full bg-[#F26B7A] transition-[width] duration-700 ease-out" style={{ width: '45%' }}></div>
           {/* Instagram Segment */}
           <div className="h-full bg-[#7CA8F9] transition-[width] duration-700 ease-out" style={{ width: '30%' }}></div>
           {/* Google Segment */}
           <div className="h-full bg-[#F5C78A] transition-[width] duration-700 ease-out" style={{ width: '15%' }}></div>
           {/* Other Segment */}
           <div className="h-full bg-[#D1D5DB] transition-[width] duration-700 ease-out flex-1"></div>
        </div>

        {/* Right Group: Stats & Action */}
        <div className="flex items-center justify-end gap-6 shrink-0 w-[240px]">
           <div className="flex items-center gap-3">
               {/* Reference Icon */}
               <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1517849845537-4d257902454a?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" className="w-full h-full object-cover grayscale opacity-80" />
               </div>
               <div className="flex flex-col items-end leading-none">
                  <span className="text-[10px] font-bold text-gray-400 mb-1">43%</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-bold text-gray-900 tabular-nums">$156,841</span>
                    <span className="text-[9px] font-bold text-gray-400">29.65%</span>
                  </div>
               </div>
           </div>
           
           <button className="bg-[#141414] text-white px-6 py-2.5 rounded-[14px] text-xs font-bold hover:bg-gray-800 transition-colors shadow-lg shadow-gray-200">
              Details
           </button>
        </div>
      </div>

      {/* Work with platforms */}
      <div className="mb-8">
         <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-gray-700">Work with platforms</h3>
            <div className="flex gap-2">
              <span className="flex items-center gap-1 bg-[#F26B7A] text-white text-[10px] font-bold px-2 py-1 rounded-full items-center">
                <ChevronDown size={10} className="rotate-180" /> 3
              </span>
              <span className="bg-[#F26B7A] text-white text-[10px] font-bold px-2 py-1 rounded-full">{user.revenueStr}</span>
            </div>
         </div>

         <div className="grid grid-cols-12 gap-4">
            {/* Dribbble Card */}
            <div className="col-span-5 bg-white rounded-[24px] px-6 py-5 flex flex-col justify-between h-[150px] shadow-elevation">
               <div className="flex items-center gap-2">
                  <img src="https://www.vectorlogo.zone/logos/dribbble/dribbble-icon.svg" className="w-6" />
                  <span className="font-bold text-gray-700">Dribbble</span>
               </div>
               <div>
                  <span className="text-3xl font-bold block">{user.platformData.dribbble.percent}%</span>
                  <span className="text-xl font-bold text-gray-300">${user.platformData.dribbble.value.toLocaleString()}</span>
               </div>
            </div>

            {/* Right Side Grid */}
            <div className="col-span-7 grid grid-cols-2 gap-4">
               {/* Instagram */}
               <div className="bg-white rounded-[24px] p-4 flex flex-col justify-between shadow-elevation">
                 <div className="flex items-center gap-2">
                    <img src="https://www.vectorlogo.zone/logos/instagram/instagram-icon.svg" className="w-5" />
                    <span className="font-bold text-sm text-gray-700">Instagram</span>
                 </div>
                 <div>
                    <span className="text-sm font-bold block">{user.platformData.instagram.percent}%</span>
                    <span className="text-xs font-bold text-gray-300">${user.platformData.instagram.value.toLocaleString()}</span>
                 </div>
               </div>

               {/* Google */}
               <div className="bg-white rounded-[24px] p-4 flex flex-col justify-between shadow-elevation relative overflow-hidden">
                 <div className="bg-stripes-gray absolute inset-0 opacity-40"></div>
                 <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-2">
                       <img src="https://www.vectorlogo.zone/logos/google/google-icon.svg" className="w-5" />
                       <span className="font-bold text-sm text-gray-700">Google</span>
                    </div>
                    <div>
                       <span className="text-sm font-bold block">{user.platformData.google.percent}%</span>
                       <span className="text-xs font-bold text-gray-300 line-through decoration-gray-300/50">${user.platformData.google.value.toLocaleString()}</span>
                    </div>
                 </div>
               </div>

               {/* Other */}
               <div className="col-span-2 bg-white rounded-[24px] p-4 flex items-center justify-between shadow-elevation">
                  <div className="flex items-center gap-2">
                     <div className="p-1 rounded-md border border-gray-200">
                        <div className="w-3 h-3 bg-[#141414] rounded-sm"></div>
                     </div>
                     <span className="font-bold text-sm text-gray-700">Other</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                     <div className="flex items-center gap-1">
                        <div className="w-3 h-3 rounded-full bg-[#141414]"></div>
                        <div className="w-3 h-3 rounded-full bg-gray-200 -ml-2 border border-white"></div>
                        <span className="text-xs font-bold ml-1">{user.platformData.other.percent}%</span>
                     </div>
                     <span className="text-xs font-bold text-gray-300">${user.platformData.other.value.toLocaleString()}</span>
                  </div>
                  <div className="flex items-baseline gap-2">
                     <span className="text-sm font-bold">7.1%</span>
                     <span className="text-xs font-bold text-gray-300">$11,135</span>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* Sales Dynamic */}
      <div>
         <div className="flex items-center justify-between mb-4">
           <span className="font-bold text-gray-700">Sales dynamic</span>
           <ArrowUpRight size={18} className="text-gray-400" />
         </div>
         <div className="bg-gradient-to-t from-white/50 to-transparent p-4 -mx-4">
            <div className="h-[80px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={user.salesTimeline}>
                  <defs>
                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="value" stroke="#f43f5e" strokeWidth={2} fill="url(#colorValue)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            
            <div className="flex justify-between px-2 text-[10px] font-bold text-gray-400 mt-2">
              <span>W 1</span>
              <span>W 3</span>
              <span>W 5</span>
              <span>W 7</span>
              <span>W 9</span>
              <span>W 11</span>
            </div>
         </div>
      </div>
    </div>
  );
};

export default SalesPersonDetails;
