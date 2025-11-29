"use client";
import { motion } from "framer-motion";
import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const paths = [
  "M-380 -189C-380 -189 -312 216 152 343C616 470 684 875 684 875",
  "M-373 -197C-373 -197 -305 208 159 335C623 462 691 867 691 867",
  "M-366 -205C-366 -205 -298 200 166 327C630 454 698 859 698 859",
];

export const BackgroundBeams = ({ className }: { className?: string }) => {
  const [beamParams, setBeamParams] = useState<
    { y2: string; duration: number; delay: number }[]
  >([]);

  useEffect(() => {
    // Defer setting state to avoid "synchronous setState in effect" warning
    // The goal is just to ensure random values are set on client-side
    const timer = setTimeout(() => {
        setBeamParams(
          paths.map(() => ({
            y2: `${93 + Math.random() * 8}%`,
            duration: Math.random() * 10 + 10,
            delay: Math.random() * 10,
          }))
        );
    }, 0);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 z-0 flex items-center justify-center",
        className
      )}
    >
      <svg
        className="pointer-events-none absolute h-full w-full"
        width="100%"
        height="100%"
        viewBox="0 0 696 316"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {paths.map((path, index) => (
          <motion.path
            key={`path-${index}`}
            d={path}
            stroke={`url(#linearGradient-${index})`}
            strokeOpacity="0.4"
            strokeWidth="0.5"
          />
        ))}
        <defs>
          {paths.map((_, index) => (
            <motion.linearGradient
              id={`linearGradient-${index}`}
              key={`gradient-${index}`}
              initial={{
                x1: "0%",
                x2: "0%",
                y1: "0%",
                y2: "0%",
              }}
              animate={{
                x1: ["0%", "100%"],
                x2: ["0%", "95%"],
                y1: ["0%", "100%"],
                y2: ["0%", beamParams[index]?.y2 || "100%"],
              }}
              transition={{
                duration: beamParams[index]?.duration || 10,
                ease: "easeInOut",
                repeat: Infinity,
                delay: beamParams[index]?.delay || 0,
              }}
            >
              <stop stopColor="#3b82f6" stopOpacity="0" />
              <stop stopColor="#3b82f6" />
              <stop offset="32.5%" stopColor="#60a5fa" />
              <stop offset="100%" stopColor="#93c5fd" stopOpacity="0" />
            </motion.linearGradient>
          ))}
        </defs>
      </svg>
    </div>
  );
};



