
import React, { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import NavigationPanel from './components/layout/NavigationPanel';
import MainDashboard from './components/MainDashboard';

const App: React.FC = () => {
  return (
    <div className="h-screen w-screen bg-[var(--bg-main)] overflow-hidden flex">
      <div className="flex h-full w-full">
        <Sidebar />
        <NavigationPanel />
        <main className="flex-1 overflow-y-auto custom-scrollbar bg-[var(--bg-main)]">
          <MainDashboard />
        </main>
      </div>
    </div>
  );
};

export default App;
