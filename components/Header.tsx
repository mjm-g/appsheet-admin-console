import * as React from 'react';
import { AppSheetLogo, ChevronDownIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between h-16 px-6 bg-white border-b border-gray-200 flex-shrink-0">
      <div className="flex items-center space-x-2">
        <AppSheetLogo />
        <span className="font-normal text-[22px] leading-[28px] text-[#5f6368]">AppSheet</span>
        <span className="text-sm text-gray-500">ENTERPRISE PLUS</span>
      </div>
      <div className="flex items-center space-x-6 h-full">
        <span className="text-sm text-gray-600">mossm@appsheet.com</span>
        <a href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900">My apps</a>
        
        <div className="relative h-full flex items-center">
          <a href="#" className="flex items-center text-sm font-medium text-blue-600">
            Admin
            <ChevronDownIcon className="w-5 h-5 ml-1" />
          </a>
          <div className="absolute bottom-[-1px] left-0 right-0 h-0.5 bg-blue-600"></div>
        </div>

        <a href="#" className="text-sm font-medium text-gray-600 hover:text-gray-900">Templates</a>
        
        <a href="#" className="flex items-center text-sm font-medium text-gray-600 hover:text-gray-900">
          Help
          <ChevronDownIcon className="w-5 h-5 ml-1" />
        </a>

        <a href="#" className="flex items-center text-sm font-medium text-gray-600 hover:text-gray-900">
          More
          <ChevronDownIcon className="w-5 h-5 ml-1" />
        </a>
      </div>
    </header>
  );
};

export default Header;