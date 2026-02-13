import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'color';
  layout?: 'horizontal' | 'vertical';
  showSlogan?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ 
  className = '', 
  variant = 'color', 
  layout = 'horizontal',
  showSlogan = false 
}) => {
  // Color logic
  const isLight = variant === 'light';
  const circleColor = isLight ? 'bg-white' : 'bg-primary-500';
  const iconColor = isLight ? 'text-primary-500' : 'text-white';
  const titleColor = isLight ? 'text-white' : 'text-primary-500';
  const sloganColor = isLight ? 'text-primary-100' : 'text-primary-600';

  // Layout logic
  const containerClasses = layout === 'vertical' 
    ? 'flex flex-col items-center text-center' 
    : 'flex items-center gap-3 text-left';
    
  const textContainerClasses = layout === 'vertical'
    ? 'flex flex-col items-center mt-3'
    : 'flex flex-col items-start';

  return (
    <div className={`${containerClasses} ${className}`}>
      {/* Logo Icon - Pink Circle with Hand & Branch */}
      <div className={`relative w-14 h-14 md:w-16 md:h-16 ${circleColor} rounded-full flex items-center justify-center shrink-0 shadow-md`}>
         <svg viewBox="0 0 100 100" className={`w-10 h-10 md:w-11 md:h-11 ${iconColor}`} fill="currentColor">
           {/* Stylized Hand Silhouette */}
           <path d="M50 85 C50 85 45 80 42 70 C40 65 42 60 42 60 L40 50 C40 50 38 48 38 45 C38 42 40 40 42 40 C43 40 44 41 44 42 L45 50 L46 40 C46 38 48 36 50 36 C51 36 52 37 52 38 L52 48 L54 40 C54 39 55 38 56 38 C57 38 58 39 58 40 L58 55 C58 65 55 85 50 85 Z" opacity="0.9"/>
           {/* Branch/Plant */}
           <path d="M50 55 C50 55 50 40 50 30 M50 30 L45 25 M50 30 L55 25 M50 40 L45 35 M50 40 L55 35 M50 50 L46 45" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
           <path d="M45 25 Q42 22 45 19 Q48 22 45 25 Z" fill="currentColor"/>
           <path d="M55 25 Q58 22 55 19 Q52 22 55 25 Z" fill="currentColor"/>
           <path d="M45 35 Q42 32 45 29 Q48 32 45 35 Z" fill="currentColor"/>
           <path d="M55 35 Q58 32 55 29 Q52 32 55 35 Z" fill="currentColor"/>
           <path d="M50 18 Q47 14 50 10 Q53 14 50 18 Z" fill="currentColor"/>
         </svg>
      </div>
      
      {/* Text Logo */}
      <div className={textContainerClasses}>
        <span className={`text-3xl md:text-4xl font-logo font-bold tracking-wider leading-none ${titleColor}`}>
          KASAEMO
        </span>
        {showSlogan && (
          <span className={`mt-1 text-xs md:text-sm font-sans font-medium tracking-wide ${sloganColor} ${layout === 'vertical' ? 'max-w-xs' : ''}`}>
            Касаемо лучшего для Вашей кожи
          </span>
        )}
      </div>
    </div>
  );
};
