import React from 'react';
import { Package, HelpCircle, ChevronDown } from 'lucide-react';

export default function DashboardWidgets() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Credit Card (Green) */}
      <div className="bg-finti-green rounded-3xl p-7 relative overflow-hidden shadow-lg shadow-finti-green/20">
        <div className="w-48 h-48 bg-white/30 rounded-full absolute -right-12 -top-12 blur-2xl"></div>
        <div className="w-48 h-48 bg-white/20 rounded-full absolute -left-12 -bottom-12 blur-2xl"></div>
        
        <div className="flex items-center gap-2 mb-10 relative z-10">
          <div className="w-10 h-10 bg-black rounded-full shadow-sm"></div>
          <div className="w-10 h-10 bg-gray-400 rounded-full -ml-5 mix-blend-multiply opacity-60 shadow-sm"></div>
        </div>
        
        <div className="relative z-10">
          <div className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-1.5">Card Number</div>
          <div className="text-2xl font-bold tracking-[0.15em] text-gray-800 mb-8 font-mono">3829 4820 4629 5025</div>
          
          <div className="flex justify-between items-end">
            <div>
              <div className="text-gray-500 text-[10px] font-bold uppercase tracking-wider mb-1">Card Holder Name</div>
              <div className="font-bold text-gray-800 text-sm">Anita Rose</div>
            </div>
            <div>
              <div className="text-gray-500 text-[10px] font-bold uppercase tracking-wider mb-1">Vaid Thru</div>
              <div className="font-bold text-gray-800 text-sm">09/17</div>
            </div>
          </div>
        </div>
      </div>

      {/* Saving Status (Orange) */}
      <div className="bg-finti-orange rounded-3xl p-7 text-white shadow-lg shadow-finti-orange/20 relative overflow-hidden">
        <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
        <button className="absolute top-6 right-6 bg-white/20 hover:bg-white/30 transition-colors w-7 h-7 rounded-full flex items-center justify-center shadow-sm">
          <HelpCircle size={14} strokeWidth={3} />
        </button>
        
        <h3 className="font-semibold mb-8 text-[15px] relative z-10">Your Saving Status</h3>
        
        <div className="flex items-center gap-5 relative z-10">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center shadow-inner backdrop-blur-sm">
            <div className="w-11 h-11 bg-white rounded-full flex items-center justify-center text-finti-orange shadow-md">
              <Package size={22} strokeWidth={2.5} />
            </div>
          </div>
          <div>
            <div className="text-3xl font-extrabold tracking-tight mb-0.5">4.28%</div>
            <div className="text-white/90 text-[13px] font-medium">Your spending increased</div>
          </div>
        </div>
      </div>

      {/* Working Balance (Teal) */}
      <div className="bg-finti-teal rounded-3xl p-7 shadow-lg shadow-finti-teal/20 relative overflow-hidden flex flex-col justify-between">
         <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-white/20 rounded-full blur-2xl"></div>
         <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
         
         <div className="relative z-10">
           <div className="flex justify-between items-start mb-6">
             <h3 className="font-semibold text-gray-800 text-[15px]">Your Working Balance</h3>
             <button className="text-[11px] font-bold text-gray-600 underline hover:text-gray-800 transition-colors">Saving Account</button>
           </div>
           
           <div className="text-gray-900 text-3xl font-extrabold tracking-tight">
             PKR 9,250,000
           </div>
         </div>
         
         <div className="relative z-10 flex justify-end mt-4">
           <button className="bg-white/40 hover:bg-white/50 backdrop-blur-sm px-3 py-1.5 rounded-lg font-bold text-xs text-gray-800 flex items-center gap-1 shadow-sm transition-colors">
             PKR <ChevronDown size={14} strokeWidth={3} />
           </button>
         </div>
      </div>

    </div>
  );
}
