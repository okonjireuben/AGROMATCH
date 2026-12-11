import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
  light?: boolean;
  compactOnMobile?: boolean;
}

export const FarmConnectLogo: React.FC<LogoProps> = ({ 
  className = '', 
  size = 'md',
  showTagline = false,
  light = false,
  compactOnMobile = false
}) => {
  const sizeMap = {
    sm: { icon: 28, text: 'text-lg', tagline: 'text-[9px]' },
    md: { icon: 36, text: 'text-2xl', tagline: 'text-xs' },
    lg: { icon: 46, text: 'text-3xl', tagline: 'text-sm' },
    xl: { icon: 58, text: 'text-4xl', tagline: 'text-base' },
  };

  const currentSize = sizeMap[size];
  const textSize = compactOnMobile && size === 'md'
    ? 'text-lg sm:text-2xl'
    : currentSize.text;

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Custom FarmConnect Logo Icon: Leaf + Furrow Field + Connection Node */}
      <div className="relative flex-shrink-0 flex items-center justify-center">
        <svg 
          width={currentSize.icon} 
          height={currentSize.icon} 
          viewBox="0 0 48 48" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className={`transition-transform duration-300 hover:scale-105 ${
            compactOnMobile ? 'w-7 h-7 sm:w-9 sm:h-9' : ''
          }`}
        >
          {/* Background shield / hexagon contour */}
          <rect width="48" height="48" rx="14" fill={light ? '#ffffff' : '#14532d'} />
          
          {/* Agricultural Field Furrows */}
          <path 
            d="M8 36C14 36 18 31 24 31C30 31 34 36 40 36" 
            stroke="#f59e0b" 
            strokeWidth="2.5" 
            strokeLinecap="round" 
          />
          <path 
            d="M10 40C15 40 18.5 36.5 24 36.5C29.5 36.5 33 40 38 40" 
            stroke="#fbbf24" 
            strokeWidth="2" 
            strokeLinecap="round" 
            opacity="0.8"
          />

          {/* Sprouting Green Leaf */}
          <path 
            d="M24 26C24 16 32 10 38 10C38 16 32 24 24 26Z" 
            fill="#4ade80" 
          />
          <path 
            d="M24 26C24 18 16 13 11 14C11 20 18 26 24 26Z" 
            fill="#22c55e" 
          />

          {/* Connection Hub / Node */}
          <circle cx="24" cy="26" r="3.5" fill="#fef08a" stroke="#15803d" strokeWidth="1.5" />
          
          {/* Network Connection Lines */}
          <path 
            d="M24 26L34 16M24 26L14 18" 
            stroke="#ffffff" 
            strokeWidth="1.8" 
            strokeLinecap="round" 
            strokeDasharray="2 2"
          />
          <circle cx="34" cy="16" r="2" fill="#ffffff" />
          <circle cx="14" cy="18" r="2" fill="#ffffff" />
        </svg>
      </div>

      <div className="flex flex-col">
        <div className="flex items-center tracking-tight">
          <span className={`font-black ${textSize} ${light ? 'text-white' : 'text-forest-900'} font-display`}>
            Farm<span className="text-forest-600">Connect</span>
          </span>
          <span className="ml-1 w-2 h-2 rounded-full bg-harvest-500 animate-pulse"></span>
        </div>
        {showTagline && (
          <span className={`${compactOnMobile ? 'hidden sm:block' : ''} ${currentSize.tagline} font-medium ${light ? 'text-forest-200' : 'text-slate-500'} tracking-wide`}>
            Connecting Farmers to Markets
          </span>
        )}
      </div>
    </div>
  );
};

