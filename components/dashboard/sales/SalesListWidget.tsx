import React from 'react';
import SalesPersonRow from './SalesPersonRow';
import SalesPersonDetails from './SalesPersonDetails';
import { UserMetrics } from '../../../data/user-data';

interface SalesListWidgetProps {
  users: UserMetrics[];
  selectedUserId: string | null;
  onUserClick: (id: string) => void;
}

const SalesListWidget: React.FC<SalesListWidgetProps> = ({ users, selectedUserId, onUserClick }) => {
  return (
    <div className="col-span-6 row-span-2 bg-white p-[24px] rounded-[28px] shadow-elevation flex flex-col gap-[8px] transition-all duration-500 max-h-[780px] overflow-y-auto custom-scrollbar">
      <div className="flex items-center justify-between text-[10px] font-bold text-gray-400 uppercase tracking-widest px-4">
        <span className="w-[120px]">Sales</span>
        <span className="flex-1">Revenue</span>
        <span className="w-20">Leads</span>
        <span className="w-16">KPI</span>
        <span className="w-16">W/L</span>
      </div>
      
      {users.map(user => {
        const isSelected = selectedUserId === user.id;
        return (
          <React.Fragment key={user.id}>
            <SalesPersonRow 
              user={user}
              isSelected={isSelected}
              onClick={() => onUserClick(user.id)}
              expanded={isSelected}
            />
            {isSelected && <SalesPersonDetails user={user} />}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export default SalesListWidget;
