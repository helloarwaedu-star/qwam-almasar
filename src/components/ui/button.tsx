import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
}

export function Button({ variant = 'primary', className, ...props }: ButtonProps) {
  const baseClasses = "px-6 py-3 rounded-lg font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    primary: "bg-navy text-white hover:bg-dark-navy focus-visible:ring-navy",
    secondary: "bg-gold text-white hover:bg-[#B8962E] focus-visible:ring-gold"
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${className || ''}`}
      {...props}
    />
  );
}