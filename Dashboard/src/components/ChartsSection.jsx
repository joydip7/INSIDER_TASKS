import React from 'react';
import { TrendingUp } from 'lucide-react';

export default function ChartsSection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
       {/* Simple Bar Chart 1 */}
       <div className="bg-white rounded-3xl p-7 shadow-sm border border-gray-100/50 hover:shadow-md transition-shadow">
          <div className="text-gray-400 text-sm font-semibold mb-2">Spending By Week</div>
          <div className="flex items-center gap-3 mb-5">
            <span className="text-orange-500 font-extrabold text-2xl">210k</span>
            <span className="bg-green-50 text-green-600 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
              23k <TrendingUp size={12} strokeWidth={3} />
            </span>
          </div>
          <div className="text-gray-400 text-xs font-medium mb-5">Current Month</div>
          <div className="flex items-end h-20 gap-2.5">
             <div className="w-full bg-gray-100 hover:bg-gray-200 transition-colors rounded-t-md h-[30%]"></div>
             <div className="w-full bg-gray-100 hover:bg-gray-200 transition-colors rounded-t-md h-[60%]"></div>
             <div className="w-full bg-gradient-to-t from-orange-400 to-orange-500 rounded-t-md h-[95%] shadow-[0_8px_16px_rgba(249,115,22,0.3)] relative group">
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-[10px] font-bold py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">Max</div>
             </div>
             <div className="w-full bg-gray-100 hover:bg-gray-200 transition-colors rounded-t-md h-[45%]"></div>
             <div className="w-full bg-gray-100 hover:bg-gray-200 transition-colors rounded-t-md h-[25%]"></div>
          </div>
       </div>

       {/* Simple Bar Chart 2 */}
       <div className="bg-white rounded-3xl p-7 shadow-sm border border-gray-100/50 hover:shadow-md transition-shadow">
          <div className="text-gray-400 text-sm font-semibold mb-2">Savings</div>
          <div className="flex items-center gap-3 mb-5">
            <span className="text-finti-purple font-extrabold text-2xl">185k</span>
            <span className="bg-purple-50 text-finti-purple text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
              45k <TrendingUp size={12} strokeWidth={3} />
            </span>
          </div>
          <div className="text-gray-400 text-xs font-medium mb-5">Current Month</div>
          <div className="flex items-end h-20 gap-2.5">
             <div className="w-full bg-gray-100 hover:bg-gray-200 transition-colors rounded-t-md h-[25%]"></div>
             <div className="w-full bg-gray-100 hover:bg-gray-200 transition-colors rounded-t-md h-[45%]"></div>
             <div className="w-full bg-gradient-to-t from-finti-purple to-finti-purple-light rounded-t-md h-[100%] shadow-[0_8px_16px_rgba(110,56,213,0.3)]"></div>
             <div className="w-full bg-gray-100 hover:bg-gray-200 transition-colors rounded-t-md h-[30%]"></div>
             <div className="w-full bg-gray-100 hover:bg-gray-200 transition-colors rounded-t-md h-[20%]"></div>
          </div>
       </div>

       {/* Simple Bar Chart 3 */}
       <div className="bg-white rounded-3xl p-7 shadow-sm border border-gray-100/50 hover:shadow-md transition-shadow">
          <div className="text-gray-400 text-sm font-semibold mb-2">Credit Card Spendings</div>
          <div className="flex items-center gap-3 mb-5">
            <span className="text-finti-teal font-extrabold text-2xl">124k</span>
            <span className="bg-teal-50 text-finti-teal text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
              29k <TrendingUp size={12} strokeWidth={3} />
            </span>
          </div>
          <div className="text-gray-400 text-xs font-medium mb-5">Current Month</div>
          <div className="flex items-end h-20 gap-2.5">
             <div className="w-full bg-gray-100 hover:bg-gray-200 transition-colors rounded-t-md h-[40%]"></div>
             <div className="w-full bg-gray-100 hover:bg-gray-200 transition-colors rounded-t-md h-[25%]"></div>
             <div className="w-full bg-gradient-to-t from-finti-teal to-teal-300 rounded-t-md h-[80%] shadow-[0_8px_16px_rgba(0,224,198,0.3)]"></div>
             <div className="w-full bg-gray-100 hover:bg-gray-200 transition-colors rounded-t-md h-[50%]"></div>
             <div className="w-full bg-gray-100 hover:bg-gray-200 transition-colors rounded-t-md h-[30%]"></div>
          </div>
       </div>
    </div>
  );
}
