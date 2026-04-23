import React from 'react';
import { Search, Folder, Mail, MoreVertical } from 'lucide-react';

export default function Header() {
  return (
    <header className="flex items-center justify-between px-10 py-8 text-white z-10 relative">
      {/* Search Bar */}
      <div className="flex bg-white/20 hover:bg-white/30 focus-within:bg-white/30 transition-colors rounded-xl px-5 py-3 w-80 items-center border border-white/30 shadow-sm backdrop-blur-md">
         <Search size={18} className="mr-3 text-white" strokeWidth={2.5} />
         <input 
            type="text" 
            placeholder="Search.." 
            className="bg-transparent border-none outline-none text-white placeholder-white/80 w-full text-[15px] font-bold tracking-wide" 
         />
      </div>
      
      {/* Center Icons */}
      <div className="flex items-center gap-8 text-white absolute left-1/2 -translate-x-1/2 drop-shadow-md">
        <button className="hover:scale-110 transition-transform"><Folder size={22} strokeWidth={2.5} /></button>
        <button className="hover:scale-110 transition-transform"><Mail size={22} strokeWidth={2.5} /></button>
        <button className="hover:scale-110 transition-transform"><MoreVertical size={22} strokeWidth={2.5} /></button>
      </div>
      
      {/* Right Navigation */}
      <div className="flex items-center gap-8 drop-shadow-sm">
         <button className="font-bold text-white hover:text-white/90 transition-colors text-[15px]">Wallet</button>
         <button className="font-semibold text-white/90 hover:text-white transition-colors text-[15px]">Invoices</button>
         
         <div className="flex items-center gap-3 ml-4 cursor-pointer hover:scale-105 transition-transform">
            <span className="font-bold text-white text-[15px]">Hi, Shakir</span>
            <div className="w-11 h-11 rounded-full overflow-hidden border-[3px] border-white shadow-lg">
              <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Shakir" alt="Avatar" className="w-full h-full object-cover bg-orange-300" />
            </div>
         </div>
      </div>
    </header>
  );
}
