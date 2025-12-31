import React from 'react';
import { 
  Compass, 
  LayoutGrid, 
  FileText, 
  Layers, 
  Palette, 
  MessageSquare, 
  Settings 
} from 'lucide-react';

const Sidebar: React.FC = () => {
  return (
    <div className="w-[72px] bg-white border-r border-subtle flex flex-col items-center py-4 justify-between h-full overflow-y-auto custom-scrollbar">
      {/* Top section */}
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 bg-[#141414] rounded-full flex items-center justify-center text-white font-bold text-xl mb-3">
          C
        </div>
        
        <div className="flex flex-col gap-4">
          <SidebarIcon icon={<Compass size={22} />} />
          <SidebarIcon icon={<LayoutGrid size={22} />} active />
          <SidebarIcon icon={<FileText size={22} />} />
          <SidebarIcon icon={<Layers size={22} />} />
          <SidebarIcon icon={<Palette size={22} />} />
        </div>
      </div>

      {/* Bottom section */}
      <div className="flex flex-col gap-4 items-center">
        <div className="relative">
          <SidebarIcon icon={<MessageSquare size={22} />} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#F26B7A] rounded-full border-2 border-white"></span>
        </div>
        <SidebarIcon icon={<Settings size={22} />} />
      </div>
    </div>
  );
};

interface SidebarIconProps {
  icon: React.ReactNode;
  active?: boolean;
}

const SidebarIcon: React.FC<SidebarIconProps> = ({ icon, active }) => (
  <button
    className={`p-2 rounded-[14px] transition-all duration-200 ${
      active 
        ? 'bg-[#F26B7A] text-white shadow-elevation' 
        : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
    }`}
  >
    {icon}
  </button>
);

export default Sidebar;
