
import React from 'react';
import { ChevronDown, ChevronRight, Star, Clock, Plus, FolderOpen } from 'lucide-react';

const NavigationPanel: React.FC = () => {
  return (
    <div className="w-[260px] bg-[#F7F6F4] border-r border-subtle p-4 flex flex-col gap-3 h-full overflow-y-auto custom-scrollbar">
      <div>
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2 cursor-pointer">
            <span className="font-bold text-gray-700">Codename.com</span>
            <ChevronDown size={14} className="text-gray-400" />
          </div>
        </div>

        <div className="flex flex-col gap-3 mb-6">
          <NavItem icon={<Star size={20} />} label="Starred" />
          <NavItem icon={<Clock size={20} />} label="Recent" />
          <NavItem label="Sales list" />
          <NavItem label="Goals" />
          <div className="flex items-center justify-between">
            <NavItem label="Dashboard" active />
            <Plus size={20} className="text-gray-400 cursor-pointer" />
          </div>
        </div>

        <div className="ml-4 flex flex-col gap-2 border-l-2 border-subtle pl-4 mb-6">
          <SubNavItem label="Codename" />
          <div className="flex items-center justify-between cursor-pointer">
            <SubNavItem label="Shared with me" active />
            <ChevronDown size={14} className="text-gray-400" />
          </div>
          <div className="pl-4 flex flex-col gap-2">
            <NestedItem label="Cargo2go" />
            <div className="flex items-center justify-between">
              <NestedItem label="Cloudz3r" active />
              <span className="bg-[#F26B7A] text-white text-[10px] px-1.5 py-0.5 rounded-full">2</span>
            </div>
            <NestedItem label="Idioma" />
            <NestedItem label="Syllables" />
            <NestedItem label="x-0b" />
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-[12px] font-semibold text-gray-400 uppercase tracking-wider">Reports</span>
            <Plus size={16} className="text-gray-400 cursor-pointer" />
          </div>
          <div className="flex flex-col gap-3">
             <div className="flex items-center justify-between cursor-pointer">
               <NavItem label="Share with me" />
               <ChevronDown size={14} className="text-gray-400" />
             </div>
             <div className="pl-4 flex flex-col gap-2">
               <NestedItem label="Deals by user" />
               <NestedItem label="Deal duration" />
             </div>

             <div className="flex items-center justify-between cursor-pointer">
               <NavItem label="My reports" active />
               <ChevronDown size={14} className="text-gray-400" />
             </div>
             <div className="pl-4 flex flex-col gap-2">
               <NestedItem label="Emails received" />
               <NestedItem label="Deal duration" />
               <NestedItem label="New report" active />
               <div className="flex items-center justify-between">
                 <NestedItem label="Analytics" />
                 <span className="bg-[#F26B7A] text-white text-[10px] px-1.5 py-0.5 rounded-full">7</span>
               </div>
             </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 text-gray-400 text-sm cursor-pointer hover:text-gray-600">
        <FolderOpen size={16} />
        <span>Manage folders</span>
      </div>
    </div>
  );
};

const NavItem: React.FC<{ icon?: React.ReactNode; label: string; active?: boolean }> = ({ icon, label, active }) => (
  <div className={`flex items-center gap-3 cursor-pointer py-0.5 ${active ? 'text-[#1C1C1C] font-semibold' : 'text-gray-500 hover:text-gray-700'}`}>
    {icon}
    <span className="text-[13px]">{label}</span>
  </div>
);

const SubNavItem: React.FC<{ label: string; active?: boolean }> = ({ label, active }) => (
  <div className={`text-[13px] cursor-pointer ${active ? 'text-[#1C1C1C] font-semibold' : 'text-gray-500 hover:text-gray-700'}`}>
    {label}
  </div>
);

const NestedItem: React.FC<{ label: string; active?: boolean }> = ({ label, active }) => (
  <div className={`text-[13px] cursor-pointer ${active ? 'text-[#F26B7A] font-medium' : 'text-gray-500 hover:text-gray-700'}`}>
    {label}
  </div>
);

export default NavigationPanel;
