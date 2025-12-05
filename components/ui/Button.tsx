import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'glass' | 'outline' | 'link';
  onClick?: () => void;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  onClick,
  className = '',
  size = 'md'
}) => {
  const baseStyle = "rounded-full font-medium transition-all duration-300 transform active:scale-95 flex items-center justify-center cursor-pointer";
  
  const sizeStyles = {
    sm: "px-4 py-1.5 text-xs",
    md: "px-7 py-2.5 text-sm", // Increased slightly for better visual balance
    lg: "px-8 py-3 text-base"
  };

  const variants = {
    primary: "bg-aura-blue text-white hover:brightness-110 shadow-[0_0_15px_rgba(41,151,255,0.3)]",
    secondary: "bg-[#1d1d1f] text-aura-text hover:bg-[#2c2c2e]",
    glass: "bg-white/10 backdrop-blur-md text-white hover:bg-white/20 border border-white/10",
    outline: "border border-white/30 text-white hover:border-white hover:bg-white/5",
    link: "bg-transparent text-aura-blue hover:underline px-0 py-0"
  };

  return (
    <button 
      onClick={onClick} 
      className={`${baseStyle} ${sizeStyles[size]} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};