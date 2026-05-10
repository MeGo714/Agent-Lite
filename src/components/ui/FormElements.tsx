import React from 'react';
import { cn } from '@/src/lib/utils';

export function FormField({ label, htmlFor, error, children, className }: { label: string, htmlFor?: string, error?: string, children: React.ReactNode, className?: string }) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
       {label && (
         <label htmlFor={htmlFor} className="block text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
           {label}
         </label>
       )}
       {children}
       {error && <span className="text-xs font-medium text-red-500">{error}</span>}
    </div>
  );
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input 
      {...props}
      className={cn(
        "w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm font-sans text-slate-900 dark:text-white focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:focus:border-blue-500 dark:focus:ring-blue-500 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500",
        props.className,
        props.disabled && "opacity-60 cursor-not-allowed bg-slate-50 dark:bg-slate-800"
      )} 
    />
  );
}

export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select 
      {...props}
      className={cn(
        "w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm font-sans text-slate-900 dark:text-white focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:focus:border-blue-500 dark:focus:ring-blue-500 transition-all appearance-none bg-no-repeat",
        props.className,
        props.disabled && "opacity-60 cursor-not-allowed bg-slate-50 dark:bg-slate-800"
      )}
      style={{
        backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
        backgroundPosition: `right 0.5rem center`,
        backgroundSize: `1.5em 1.5em`,
        paddingRight: `2.5rem`,
        ...props.style
      }}
    >
      {props.children}
    </select>
  );
}

export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
    return (
      <textarea 
        {...props}
        className={cn(
          "w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm font-sans text-slate-900 dark:text-white focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:focus:border-blue-500 dark:focus:ring-blue-500 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 min-h-[100px]",
          props.className,
          props.disabled && "opacity-60 cursor-not-allowed bg-slate-50 dark:bg-slate-800"
        )} 
      />
    );
}

export function Button({ type = "button", children, className, variant = 'primary', ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' | 'ghost' }) {
    
    let variantStyles = "";
    if (variant === 'primary') {
        variantStyles = "bg-blue-600 dark:bg-blue-600 text-white border-transparent hover:bg-blue-700 dark:hover:bg-blue-500 active:bg-blue-800 shadow-sm shadow-blue-600/20";
    } else if (variant === 'secondary') {
        variantStyles = "bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900 border-transparent hover:bg-slate-900 dark:hover:bg-white active:bg-black shadow-sm";
    } else if (variant === 'outline') {
        variantStyles = "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 active:bg-slate-100 dark:active:bg-slate-800 shadow-sm";
    } else if (variant === 'ghost') {
        variantStyles = "bg-transparent text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100 active:bg-slate-200 dark:active:bg-slate-700";
    }

    return (
        <button 
            type={type}
            className={cn(
                "rounded-xl border py-2.5 px-4 text-sm font-semibold transition-all flex justify-center items-center gap-2",
                "disabled:opacity-60 disabled:cursor-not-allowed",
                variantStyles,
                className
            )}
            {...props}
        >
            {children}
        </button>
    )
}
