import React from 'react';
import { 
  Search, 
  Settings, 
  ArrowRight, 
  ArrowDownRight, 
  ArrowUpRight, 
  ArrowLeft, 
  Droplet, 
  DollarSign, 
  Zap, 
  Smartphone, 
  CreditCard 
} from 'lucide-react';

export default function TransactionsSection() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 pb-12">
      
      {/* Latest Transactions */}
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100/50 md:col-span-2 hover:shadow-md transition-shadow">
         <div className="flex justify-between items-center mb-8">
           <h3 className="font-bold text-gray-800 text-lg">Latest Transactions</h3>
           <div className="flex gap-4 text-gray-400">
             <button className="hover:text-gray-600 transition-colors"><Search size={18} /></button>
             <button className="hover:text-gray-600 transition-colors"><Settings size={18} /></button>
           </div>
         </div>

         <div className="space-y-8">
           <div>
             <div className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-5">Mon, Mar 1</div>
             
             <div className="flex justify-between items-center mb-5 group">
                <div className="flex items-center gap-5">
                   <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-500 group-hover:bg-gray-100 transition-colors">
                     <ArrowRight size={20} strokeWidth={2.5} />
                   </div>
                   <div className="font-semibold text-gray-800 text-[15px]">Payment Sent to Shakir</div>
                </div>
                <div className="font-bold text-gray-800">$560.00</div>
             </div>

             <div className="flex justify-between items-center mb-5 group">
                <div className="flex items-center gap-5">
                   <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-500 group-hover:bg-gray-100 transition-colors">
                     <ArrowDownRight size={20} strokeWidth={2.5} />
                   </div>
                   <div className="font-semibold text-gray-800 text-[15px]">Salary from Redwhale</div>
                </div>
                <div className="font-bold text-gray-800">$12,200.00</div>
             </div>

             <div className="flex justify-between items-center group">
                <div className="flex items-center gap-5">
                   <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-500 group-hover:bg-gray-100 transition-colors">
                     <ArrowUpRight size={20} strokeWidth={2.5} />
                   </div>
                   <div className="font-semibold text-gray-800 text-[15px]">Money Sent to Wise.com</div>
                </div>
                <div className="font-bold text-gray-800">$3,000.00</div>
             </div>
           </div>

           <div>
             <div className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-5">Mon, Mar 1</div>
             <div className="flex justify-between items-center group">
                <div className="flex items-center gap-5">
                   <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-500 group-hover:bg-gray-100 transition-colors">
                     <ArrowLeft size={20} strokeWidth={2.5} />
                   </div>
                   <div className="font-semibold text-gray-800 text-[15px]">Purchased Macbook Pro</div>
                </div>
                <div className="font-bold text-gray-800">$5560.00</div>
             </div>
           </div>
         </div>
      </div>

      {/* Upcoming Transactions */}
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100/50 hover:shadow-md transition-shadow">
         <div className="flex justify-between items-center mb-8">
           <h3 className="font-bold text-gray-800 text-lg">Upcoming Transactions</h3>
           <button className="text-gray-400 hover:text-gray-600 text-xs font-bold transition-colors">View All</button>
         </div>

         <div className="space-y-8">
           <div>
             <div className="text-gray-400 text-[11px] font-bold uppercase tracking-wider mb-4">Today</div>
             <div className="flex justify-between items-center group">
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 bg-gradient-to-tr from-finti-purple to-finti-purple-light shadow-md shadow-finti-purple/20 rounded-2xl flex items-center justify-center text-white">
                     <Droplet size={20} strokeWidth={2.5} />
                   </div>
                   <div>
                     <div className="font-bold text-[15px] text-gray-800">Water Bill</div>
                     <div className="text-xs text-gray-400 font-medium">Unsuccessfully</div>
                   </div>
                </div>
                <div className="font-bold text-sm text-red-500 bg-red-50 px-2 py-1 rounded-md">- $280</div>
             </div>
           </div>

           <div>
             <div className="text-gray-400 text-[11px] font-bold uppercase tracking-wider mb-4">Tomorrow</div>
             
             <div className="flex justify-between items-center mb-5 group">
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 bg-gradient-to-tr from-red-400 to-red-500 shadow-md shadow-red-400/20 rounded-2xl flex items-center justify-center text-white">
                     <DollarSign size={20} strokeWidth={2.5} />
                   </div>
                   <div>
                     <div className="font-bold text-[15px] text-gray-800">Income: Salary Oct</div>
                     <div className="text-xs text-gray-400 font-medium">Successfully</div>
                   </div>
                </div>
                <div className="font-bold text-sm text-green-600 bg-green-50 px-2 py-1 rounded-md">+ $1200</div>
             </div>

             <div className="flex justify-between items-center mb-5 group">
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 bg-gradient-to-tr from-blue-400 to-blue-500 shadow-md shadow-blue-400/20 rounded-2xl flex items-center justify-center text-white">
                     <Zap size={20} strokeWidth={2.5} />
                   </div>
                   <div>
                     <div className="font-bold text-[15px] text-gray-800">Electric Bill</div>
                     <div className="text-xs text-gray-400 font-medium">Successfully</div>
                   </div>
                </div>
                <div className="font-bold text-sm text-red-500 bg-red-50 px-2 py-1 rounded-md">- $480</div>
             </div>

             <div className="flex justify-between items-center mb-5 group">
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 bg-gradient-to-tr from-yellow-400 to-yellow-500 shadow-md shadow-yellow-400/20 rounded-2xl flex items-center justify-center text-white">
                     <Smartphone size={20} strokeWidth={2.5} />
                   </div>
                   <div>
                     <div className="font-bold text-[15px] text-gray-800">Income: Jane trans</div>
                     <div className="text-xs text-gray-400 font-medium">Successfully</div>
                   </div>
                </div>
                <div className="font-bold text-sm text-green-600 bg-green-50 px-2 py-1 rounded-md">+ $500</div>
             </div>

             <div className="flex justify-between items-center group">
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 bg-gradient-to-tr from-orange-400 to-orange-500 shadow-md shadow-orange-400/20 rounded-2xl flex items-center justify-center text-white">
                     <CreditCard size={20} strokeWidth={2.5} />
                   </div>
                   <div>
                     <div className="font-bold text-[15px] text-gray-800">Income: Jane trans</div>
                     <div className="text-xs text-gray-400 font-medium">Successfully</div>
                   </div>
                </div>
                <div className="font-bold text-sm text-green-600 bg-green-50 px-2 py-1 rounded-md">+ $500</div>
             </div>

           </div>
         </div>
      </div>

    </div>
  );
}
