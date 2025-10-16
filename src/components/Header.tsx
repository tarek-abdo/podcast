"use client";

import React from 'react';
import { LogoIcon } from './icons/LogoIcon';

export const Header: React.FC = () => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  });

  return (
    <header
      role="banner"
      className="w-full md:w-[calc(100%-20rem)] fixed flex items-center justify-center gap-4 sm:gap-6 py-4 sm:py-4 px-4 sm:px-6 mt-0 border-b border-gray-200 dark:border-gray-800 bg-white"
    >
      <div className="flex items-center flex-shrink-0">
        <LogoIcon className="h-8 w-auto sm:h-10" />
      </div>

      {/* Title - visible on small screens and up; hidden on very small viewports */}
      <div className="hidden xs:block sm:flex items-center ml-2 sm:ml-4">
        <p className="ml-0 sm:ml-6 pl-0 sm:pl-6 border-l-0 sm:border-l border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-300 text-sm sm:text-base">
          Your Best Podcaster
        </p>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Date - move to next line on very small screens using responsive utilities */}
      <div className="text-right text-gray-600 dark:text-gray-300 text-sm sm:text-base">
        <span className="block truncate max-w-[160px] sm:max-w-none capitalize">{currentDate}</span>
      </div>
    </header>
  );
};
