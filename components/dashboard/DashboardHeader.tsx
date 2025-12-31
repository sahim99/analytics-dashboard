import React from 'react';
import { Search, Menu, Plus, ChevronDown, Settings, Download, Share2 } from 'lucide-react';
import IconButton from '../common/IconButton';

const DashboardHeader: React.FC = () => {
  return (
    <>
      {/* Top Search Bar */}
      <div className="flex items-center justify-between">
        <div className="relative w-[400px]">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder='Try searching "insights"' 
            className="w-full pl-12 pr-4 py-3 bg-white border-none rounded-full focus:ring-2 focus:ring-rose-500/20 text-sm outline-none shadow-elevation text-gray-600 placeholder:text-gray-400"
          />
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 p-1.5 bg-gray-100 rounded-full">
            <Menu size={18} className="text-gray-600 ml-2" />
            <img src="https://picsum.photos/32/32?random=1" className="w-8 h-8 rounded-full border border-white" />
          </div>
          <button className="bg-[#F26B7A] text-white p-2 rounded-xl shadow-lg shadow-rose-200">
            <Plus size={24} />
          </button>
        </div>
      </div>

      {/* Header Info */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-2 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
            <Plus size={20} className="text-gray-400" />
          </div>
          <div className="flex -space-x-2">
            {[2, 3, 4].map(i => (
              <img key={i} src={`https://picsum.photos/32/32?random=${i}`} className="w-8 h-8 rounded-full border-2 border-white" />
            ))}
            <div className="w-8 h-8 rounded-full border-2 border-white bg-[#141414] text-white flex items-center justify-center text-[10px] font-bold">C</div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-4 bg-gray-50 px-4 py-2 rounded-full border border-subtle">
            <div className="flex items-center gap-2">
              <div className="w-6 h-3 bg-[#141414] rounded-full relative">
                <div className="absolute right-0.5 top-0.5 w-2 h-2 bg-white rounded-full"></div>
              </div>
              <span className="text-xs font-medium text-gray-600">Timeframe</span>
            </div>
            <div className="h-4 w-px bg-gray-300"></div>
            <div className="flex items-center gap-2 cursor-pointer">
              <span className="text-xs font-semibold text-gray-700">Sep 1 – Nov 30, 2023</span>
              <ChevronDown size={14} className="text-gray-400" />
            </div>
          </div>
          <div className="flex items-center gap-2">
             <IconButton icon={<Settings size={18} />} />
             <IconButton icon={<Download size={18} />} />
             <IconButton icon={<Share2 size={18} />} />
          </div>
        </div>
      </div>
      
      <h1 className="text-[32px] font-semibold text-gray-300 tracking-[-0.01em] mt-0 mb-0">New report</h1>
    </>
  );
};

export default DashboardHeader;
