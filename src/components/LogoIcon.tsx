import React from 'react';

export const LogoIcon = ({ className = "w-10 h-10" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <mask id="hole">
        <rect width="100" height="100" fill="white" />
        <circle cx="59" cy="64" r="12" fill="black" />
      </mask>
    </defs>
    
    {/* Left Green Block */}
    <rect x="15" y="28" width="14" height="14" rx="1.5" fill="#22c55e" />
    
    {/* Top Green Block */}
    <rect x="33" y="10" width="14" height="14" rx="1.5" fill="#22c55e" />
    
    {/* Blue 'b' */}
    <g mask="url(#hole)">
      <path d="M 33 29.5 A 1.5 1.5 0 0 1 34.5 28 L 45.5 28 A 1.5 1.5 0 0 1 47 29.5 L 47 64 L 33 64 Z" fill="#3b4b86" />
      <circle cx="59" cy="64" r="26" fill="#3b4b86" />
    </g>
  </svg>
);
