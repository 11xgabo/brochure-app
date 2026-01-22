
import React from 'react';
import { BRAND_COLORS } from '../types';

interface PlaceholderBoxProps {
  label: string;
  className?: string;
  height?: string;
  icon?: React.ReactNode;
}

const PlaceholderBox: React.FC<PlaceholderBoxProps> = ({ 
  label, 
  className = "", 
  height = "h-48",
  icon 
}) => {
  return (
    <div 
      className={`flex flex-col items-center justify-center border-2 border-dashed rounded-lg bg-gray-50 ${className} ${height}`}
      style={{ borderColor: BRAND_COLORS.silver }}
    >
      {icon && <div className="mb-3 text-gray-400">{icon}</div>}
      <span className="text-xs font-bold tracking-widest text-gray-400 uppercase">
        {label}
      </span>
    </div>
  );
};

export default PlaceholderBox;
