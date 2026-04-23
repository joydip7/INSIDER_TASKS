import React from 'react';
import { 
  LayoutDashboard, 
  ArrowLeftRight, 
  Users, 
  Sparkles, 
  Library, 
  Wallet, 
  Contact, 
  FileText, 
  Calendar,
  HelpCircle
} from 'lucide-react';

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r border-gray-100 hidden md:flex flex-col shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-10 relative">
      {/* Logo */}
      <div className="p-8 flex items-center gap-3 text-finti-purple font-bold text-2xl tracking-tight">
        <div className="w-8 h-8 bg-gradient-to-tr from-finti-purple to-finti-purple-light rounded-xl transform rotate-45 shadow-md flex-shrink-0"></div>
        Super Finti
      </div>
      
      {/* Main Navigation */}
      <div className="px-8 py-3 text-[11px] font-bold text-gray-400 uppercase tracking-widest mt-2">
        Main Navigation
      </div>
      <nav className="flex-1 px-4 space-y-1 mt-2">
        <a href="#" className="flex items-center gap-4 px-4 py-3 text-finti-purple bg-finti-purple/10 rounded-xl font-semibold transition-colors">
          <LayoutDashboard size={20} strokeWidth={2.5} /> 
          Dashboard
        </a>
        <a href="#" className="flex items-center gap-4 px-4 py-3 text-gray-500 hover:bg-gray-50 hover:text-gray-700 rounded-xl font-medium transition-colors">
          <ArrowLeftRight size={20} strokeWidth={2.5} /> 
          Transactions
        </a>
        <a href="#" className="flex items-center gap-4 px-4 py-3 text-gray-500 hover:bg-gray-50 hover:text-gray-700 rounded-xl font-medium transition-colors">
          <Users size={20} strokeWidth={2.5} /> 
          Contacts
        </a>
        <a href="#" className="flex items-center gap-4 px-4 py-3 text-gray-500 hover:bg-gray-50 hover:text-gray-700 rounded-xl font-medium transition-colors">
          <Sparkles size={20} strokeWidth={2.5} /> 
          Features
        </a>
        <a href="#" className="flex items-center gap-4 px-4 py-3 text-gray-500 hover:bg-gray-50 hover:text-gray-700 rounded-xl font-medium transition-colors">
          <Library size={20} strokeWidth={2.5} /> 
          Library
        </a>
      </nav>

      {/* Settings & Schedules */}
      <div className="px-8 py-3 text-[11px] font-bold text-gray-400 uppercase tracking-widest mt-6">
        Settings & Schedules
      </div>
      <nav className="px-4 space-y-1 mt-2 mb-8">
         <a href="#" className="flex items-center gap-4 px-4 py-3 text-gray-500 hover:bg-gray-50 hover:text-gray-700 rounded-xl font-medium transition-colors">
          <Wallet size={20} strokeWidth={2.5} /> 
          Base Wallet
        </a>
        <a href="#" className="flex items-center gap-4 px-4 py-3 text-gray-500 hover:bg-gray-50 hover:text-gray-700 rounded-xl font-medium transition-colors">
          <Contact size={20} strokeWidth={2.5} /> 
          My Contacts
        </a>
        <a href="#" className="flex items-center gap-4 px-4 py-3 text-gray-500 hover:bg-gray-50 hover:text-gray-700 rounded-xl font-medium transition-colors">
          <FileText size={20} strokeWidth={2.5} /> 
          Invoices
        </a>
         <a href="#" className="flex items-center gap-4 px-4 py-3 text-gray-500 hover:bg-gray-50 hover:text-gray-700 rounded-xl font-medium transition-colors">
          <Calendar size={20} strokeWidth={2.5} /> 
          Schedules
        </a>
      </nav>

      {/* Help Center Box */}
      <div className="p-5 mx-6 mb-8 bg-gradient-to-br from-yellow-50 to-orange-100 rounded-2xl text-center relative shadow-sm border border-orange-100/50">
        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-orange-500 absolute -top-5 left-1/2 -translate-x-1/2 shadow-md">
          <HelpCircle size={24} strokeWidth={2.5} />
        </div>
        <div className="mt-5 font-bold text-gray-800 text-[15px]">Help Center</div>
        <div className="text-[11px] text-gray-500 mt-2 mb-4 leading-relaxed px-2">Having trouble in Finti. Please contact us for more questions.</div>
        <button className="bg-white text-gray-800 text-xs font-bold py-2.5 px-4 rounded-xl w-full shadow-sm hover:shadow-md transition-shadow">
          Go To Help Center
        </button>
      </div>
    </aside>
  );
}
