import React from 'react';
import { Battery, Wifi } from 'lucide-react';

interface IPodScreenProps {
  title: string;
  children: React.ReactNode;
  showIcons?: boolean;
  padded?: boolean;
}

const IPodScreen: React.FC<IPodScreenProps> = ({ title, children, showIcons = true, padded = true }) => {
  return (
    <div className="ipod-screen w-full aspect-[3/3.2] md:aspect-[3/3] flex flex-col">
      {/* Header bar */}
      <div className="ipod-header shrink-0">
        <span className="truncate">{title}</span>
        {showIcons && (
          <div className="flex items-center gap-1.5">
            <Wifi className="w-3.5 h-3.5" />
            <Battery className="w-4 h-4 fill-current" />
          </div>
        )}
      </div>

      {/* Content area */}
      <div className={`flex-1 min-h-0 overflow-hidden${padded ? ' p-4' : ''}`}>
        {children}
      </div>
    </div>
  );
};

export default IPodScreen;
