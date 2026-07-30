import React from "react";
import { cn } from "@/lib/cn";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "tertiary";
};

export function Button({ children, variant = "primary", className = "", ...props }: ButtonProps) {
  const variantStyles = {
    primary: "bg-white text-gray-900 border border-gray-300 hover:bg-gray-50",
    secondary: "bg-white text-gray-900 border border-gray-300 hover:bg-gray-50",
    tertiary: "bg-white text-gray-900 border border-gray-300 hover:bg-gray-50",
  };

  return (
    <button className={cn("cursor-pointer inline-flex items-center justify-center font-medium transition-colors focus:outline-none px-4 py-1.5 rounded-lg text-sm gap-4", 
      variantStyles[variant],
      className
    )}
    {...props}
    >
      {children}
    </button>
  );
}