import React from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  alignment?: 'center' | 'right';
}

export function SectionHeading({ title, subtitle, className, alignment = 'right' }: SectionHeadingProps) {
  const alignClasses = alignment === 'center' ? 'text-center' : 'text-right';

  return (
    <div className={`mb-10 ${alignClasses} ${className || ''}`}>
      <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-3">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg text-gray max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}