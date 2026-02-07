'use client';

import { ReactNode } from 'react';
import clsx from 'clsx';

interface GlassContainerProps {
  children: ReactNode;
  className?: string;
}

export default function GlassContainer({ children, className }: GlassContainerProps) {
  return (
    <div 
      className={clsx(
        'bg-white bg-opacity-25 backdrop-blur-lg border border-white border-opacity-20 rounded-xl shadow-lg',
        className
      )}
    >
      {children}
    </div>
  );
}