import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface GlassButtonProps extends HTMLMotionProps<'button'> {
  children: ReactNode;
  variant?: 'primary' | 'secondary';
}

export function GlassButton({ children, className, variant = 'secondary', ...props }: GlassButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "px-6 py-3 rounded-xl font-medium transition-all duration-300 backdrop-blur-md outline-none focus:ring-2 focus:ring-brand-violet/50",
        variant === 'primary' 
          ? "bg-gradient-to-r from-brand-violet to-brand-indigo text-white shadow-[0_0_20px_rgba(124,58,237,0.4)] hover:shadow-[0_0_30px_rgba(124,58,237,0.6)]" 
          : "bg-[rgba(26,32,44,0.5)] border border-[rgba(124,58,237,0.2)] text-gray-200 hover:border-[rgba(124,58,237,0.5)] hover:bg-[rgba(26,32,44,0.8)]",
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
