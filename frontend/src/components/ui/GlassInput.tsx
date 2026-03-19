import type { InputHTMLAttributes } from 'react';
import { forwardRef } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface GlassInputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
}

export const GlassInput = forwardRef<HTMLInputElement, GlassInputProps>(
  ({ className, icon, ...props }, ref) => {
    return (
      <div className="relative w-full">
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-cyan">
            {icon}
          </div>
        )}
        <input
          ref={ref}
          className={cn(
            "w-full bg-[rgba(26,32,44,0.6)] border border-[rgba(124,58,237,0.3)] text-white rounded-xl py-4 transition-all duration-300",
            "focus:outline-none focus:border-brand-violet focus:ring-2 focus:ring-brand-violet/50",
            "placeholder:text-gray-400",
            icon ? "pl-12 pr-4" : "px-4",
            className
          )}
          {...props}
        />
      </div>
    );
  }
);
GlassInput.displayName = 'GlassInput';
