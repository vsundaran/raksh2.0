import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const cn = (...inputs) => twMerge(clsx(inputs));

export const Card = ({ children, className }) => (
  <div className={cn("bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden", className)}>
    {children}
  </div>
);

export const Button = ({ children, className, variant = 'primary', ...props }) => {
  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200',
    secondary: 'bg-white text-slate-900 border border-slate-200 hover:bg-slate-50',
    outline: 'bg-transparent text-blue-600 border border-blue-600 hover:bg-blue-50',
    danger: 'bg-red-600 text-white hover:bg-red-700 shadow-lg shadow-red-200',
    ghost: 'bg-transparent text-slate-600 hover:bg-slate-100',
  };

  return (
    <button 
      className={cn(
        "px-4 py-2.5 rounded-xl font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export const Badge = ({ children, variant = 'info' }) => {
  const variants = {
    info: 'bg-blue-50 text-blue-700 border-blue-100',
    success: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    warning: 'bg-amber-50 text-amber-700 border-amber-100',
    error: 'bg-red-50 text-red-700 border-red-100',
    neutral: 'bg-slate-50 text-slate-700 border-slate-100',
  };

  return (
    <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-semibold border uppercase tracking-wider", variants[variant])}>
      {children}
    </span>
  );
};

export const PageHeader = ({ title, subtitle, action }) => (
  <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
    <div>
      <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
      {subtitle && <p className="text-slate-500 mt-1">{subtitle}</p>}
    </div>
    {action && <div className="flex-shrink-0">{action}</div>}
  </div>
);

export const Input = ({ label, error, ...props }) => (
  <div className="space-y-1.5">
    {label && <label className="text-sm font-semibold text-slate-700">{label}</label>}
    <input 
      className={cn(
        "w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none transition-all duration-200 focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500",
        error && "border-red-500 focus:ring-red-500/20 focus:border-red-500"
      )}
      {...props}
    />
    {error && <p className="text-xs text-red-600 font-medium">{error}</p>}
  </div>
);
