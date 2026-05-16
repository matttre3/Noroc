import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => {
  return (
    <input
      className={cn(
        "h-13 w-full rounded-full border-4 border-ink bg-yellow px-5 font-black text-ink shadow-brutal-sm outline-none placeholder:text-ink/60 focus:translate-x-[2px] focus:translate-y-[2px] focus:shadow-none",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = "Input";

export { Input };
