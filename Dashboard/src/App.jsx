import React from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardWidgets from './components/DashboardWidgets';
import ChartsSection from './components/ChartsSection';
import TransactionsSection from './components/TransactionsSection';

function App() {
  return (
    <div className="flex h-screen overflow-hidden bg-finti-gray font-sans selection:bg-finti-purple selection:text-white">
      
      {/* Sidebar Component */}
      <Sidebar />

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto relative z-0 scroll-smooth">
        
        {/* Purple Background Header Area */}
        <div className="absolute top-0 left-0 right-0 h-[340px] bg-gradient-to-br from-finti-purple via-finti-purple-light to-[#8A4CEB] rounded-bl-[60px] -z-10 shadow-lg shadow-finti-purple/20"></div>
        
        {/* Header Component */}
        <Header />

        {/* Dashboard Content Container */}
        <div className="px-10 pt-4 max-w-[1600px] mx-auto">
          
          <DashboardWidgets />
          
          <ChartsSection />
          
          <TransactionsSection />
          
        </div>
      </main>
    </div>
  );
}

export default App;
