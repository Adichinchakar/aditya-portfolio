"use client";

import { motion, HTMLMotionProps } from "@/lib/motion";
import { cn } from "@/lib/utils";
import React from "react";

interface CardProps extends HTMLMotionProps<"div"> {
    children: React.ReactNode;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
    ({ className, children, ...props }, ref) => {
        return (
            <motion.div
                ref={ref}
                className={cn(
                    "bg-white border border-zinc-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.02)] rounded-2xl transition-shadow hover:shadow-[0_4px_24px_rgba(0,0,0,0.04)]",
                    className
                )}
                {...props}
            >
                {children}
            </motion.div>
        );
    }
);

Card.displayName = "Card";
