import React, { useState, useMemo } from 'react';
import { MOCK_USERS, DEFAULT_METRICS } from '../data/user-data';
import DashboardHeader from './dashboard/DashboardHeader';
import RevenueOverview from './dashboard/widgets/RevenueOverview';
import AggregateBreakdown from './dashboard/widgets/AggregateBreakdown';
import ReferrerListWidget from './dashboard/widgets/ReferrerListWidget';
import ReferrerChartWidget from './dashboard/widgets/ReferrerChartWidget';
import PlatformValueWidget from './dashboard/widgets/PlatformValueWidget';
import SalesListWidget from './dashboard/sales/SalesListWidget';

const MainDashboard: React.FC = () => {
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);

  // Derive current metrics based on selection, or default to aggregate
  const currentMetrics = useMemo(() => {
    return MOCK_USERS.find(u => u.id === selectedUserId) ?? DEFAULT_METRICS;
  }, [selectedUserId]);

  const handleUserClick = (id: string) => {
    setSelectedUserId(prev => prev === id ? null : id);
  };

  return (
    <div className="px-8 py-6 flex flex-col gap-[24px] h-full">
      <DashboardHeader />
      
      {/* Revenue Section */}
      <div className="flex flex-col gap-[24px] mb-4">
        <RevenueOverview metrics={currentMetrics} />
        <AggregateBreakdown metrics={currentMetrics} />
      </div>

      {/* Widgets Grid */}
      <div className="grid grid-cols-12 gap-[24px] items-start auto-rows-min">
        {/* Left Column Widgets */}
        <ReferrerListWidget metrics={currentMetrics} />
        <ReferrerChartWidget />
        
        {/* Center/Right Column Sales List */}
        <SalesListWidget 
          users={MOCK_USERS} 
          selectedUserId={selectedUserId} 
          onUserClick={handleUserClick} 
        />
        
        {/* Bottom Right Platform Value */}
        <PlatformValueWidget />
      </div>
    </div>
  );
};

export default MainDashboard;
