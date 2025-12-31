import React from 'react';

interface PlatformBarProps {
  value: string;
  label: string;
  height: string;
  active?: boolean;
  avatars?: string[];
}

const PlatformBar: React.FC<PlatformBarProps> = ({ value, label, height, active, avatars }) => (
  <div className="flex flex-col items-center gap-3 relative group w-12">
    {/* Floating Value Tag */}
    <div className={`absolute -top-12 transition-all duration-300 ${active ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0'}`}>
        <span className="bg-[#F26B7A] text-white text-[12px] font-bold px-3 py-1.5 rounded-xl shadow-lg shadow-rose-200">${value.replace('$', '')}</span>
    </div>

    {/* Bar */}
    <div className="w-[48px] h-[120px] flex flex-col-reverse relative rounded-t-2xl overflow-hidden">
        {/* Striped Background */}
       <div className={`w-full h-full absolute inset-0 ${active ? 'bg-stripes-gray' : 'bg-gray-100'}`}></div>
       {/* Actual Bar height block */}
       <div className={`absolute bottom-0 w-full rounded-t-2xl transition-all duration-500 ease-out border-t border-x border-white/40 ${active ? 'bg-stripes-gray opacity-100' : 'bg-gray-100'}`} style={{ height: '100%' }}></div>
       
       {/* Only show stripe effect on active bars, simpler gray for inactive */}
    </div>

     <div className="absolute bottom-[28px] w-[48px] flex flex-col-reverse rounded-t-2xl overflow-hidden h-[120px] pointer-events-none">
         <div className={`w-full ${active ? 'bg-stripes-gray' : 'bg-gray-100'} rounded-t-2xl border-t border-x border-white/60 transition-all duration-500`} style={{ height }}></div>
     </div>
    
    {/* Avatar Group */}
    <div className="absolute bottom-6 flex justify-center w-full z-20">
         <div className="flex -space-x-3 items-end">
            {avatars?.map((src, i) => (
                <img key={i} src={src} className="w-[28px] h-[28px] rounded-full border-2 border-white shadow-elevation object-cover bg-gray-200" />
            ))}
         </div>
    </div>

    {/* Label */}
    <div className="flex items-center gap-2 mt-2">
       {((label === 'Oct' || label === 'Nov') && active) ? <div className="w-2 h-2 rounded-full bg-[#141414]"></div> : <div className="w-2 h-2 rounded-full bg-gray-300"></div>}
       <span className="text-[11px] font-bold text-gray-500">{label}</span>
    </div>
  </div>
);

export default PlatformBar;
