import React from "react";
import { cn } from "../../lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
}

const Card = React.memo<CardProps>(
  React.forwardRef<HTMLDivElement, CardProps>(
    ({ children, className, ...props }, ref) => {
      return (
        <div
          ref={ref}
          className={cn(
            "bg-white rounded-lg border border-gray-200 shadow-sm",
            className
          )}
          {...props}
        >
          {children}
        </div>
      );
    }
  )
);

const CardHeader = React.memo<CardProps>(
  React.forwardRef<HTMLDivElement, CardProps>(
    ({ children, className, ...props }, ref) => {
      return (
        <div
          ref={ref}
          className={cn("px-6 py-4 border-b border-gray-200", className)}
          {...props}
        >
          {children}
        </div>
      );
    }
  )
);

const CardContent = React.memo<CardProps>(
  React.forwardRef<HTMLDivElement, CardProps>(
    ({ children, className, ...props }, ref) => {
      return (
        <div ref={ref} className={cn("px-6 py-4", className)} {...props}>
          {children}
        </div>
      );
    }
  )
);

const CardFooter = React.memo<CardProps>(
  React.forwardRef<HTMLDivElement, CardProps>(
    ({ children, className, ...props }, ref) => {
      return (
        <div
          ref={ref}
          className={cn("px-6 py-4 border-t border-gray-200", className)}
          {...props}
        >
          {children}
        </div>
      );
    }
  )
);

Card.displayName = "Card";
CardHeader.displayName = "CardHeader";
CardContent.displayName = "CardContent";
CardFooter.displayName = "CardFooter";

export { Card, CardHeader, CardContent, CardFooter };
