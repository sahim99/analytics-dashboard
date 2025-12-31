import React from 'react';

interface IconButtonProps {
  icon: React.ReactNode;
}

const IconButton: React.FC<IconButtonProps> = ({ icon }) => (
  <button className="p-2.5 text-gray-400 hover:bg-gray-100 rounded-xl transition-colors">
    {icon}
  </button>
);

export default IconButton;
