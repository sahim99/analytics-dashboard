import React from 'react';

interface ChartBarProps {
  height: string;
  logo: string;
  striped?: boolean;
  logoSize?: string;
  label?: string;
  logoObj?: any;
}

const ChartBar: React.FC<ChartBarProps> = ({ height, logo, striped, logoSize = "w-6", label, logoObj }) => (
  <div className="flex flex-col items-center justify-end h-full group cursor-pointer w-[56px] relative">
    {label && (
      <div className="absolute -top-11 left-1/2 -translate-x-1/2 bg-white px-3 py-1.5 rounded-[14px] shadow-lg border border-[#ECECEC] flex items-center gap-2 whitespace-nowrap z-20 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-200 pointer-events-none">
         <div className="w-2 h-2 rounded-full bg-[#EA4C89]"></div>
         <span className="text-[10px] font-semibold text-gray-700">{label}</span>
      </div>
    )}
    <div 
      className={`w-full rounded-[20px] flex items-end justify-center relative overflow-hidden transition-all duration-300 ease-out hover:shadow-md ${!striped ? 'bg-white' : ''}`} 
      style={{ 
        height,
        background: striped ? 'repeating-linear-gradient(45deg, #F2F3F5 0px, #F2F3F5 5px, #FAFAFB 5px, #FAFAFB 10px)' : undefined,
        boxShadow: '0 8px 24px rgba(0,0,0,0.06)'
      }}
    >
       <div className="absolute bottom-[14px] opacity-90 transition-transform duration-300 group-hover:scale-105">
            {logoObj ? logoObj : <img src={logo} className={`${logoSize} object-contain select-none`} />}
       </div>
    </div>
  </div>
);

export default ChartBar;
