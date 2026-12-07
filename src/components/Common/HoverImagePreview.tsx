"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

type HoverImagePreviewProps = {
  children: React.ReactNode;
  imageSrc: string;
  alt: string;
  className?: string;
};

type PopupCoords = {
  left: number;
  top: number;
  bottom: number;
  placeBelow: boolean;
};

export default function HoverImagePreview({
  children,
  imageSrc,
  alt,
  className,
}: HoverImagePreviewProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [coords, setCoords] = useState<PopupCoords>({
    left: 0,
    top: 0,
    bottom: 0,
    placeBelow: false,
  });
  const triggerRef = useRef<HTMLSpanElement>(null);

  const springConfig = { stiffness: 120, damping: 16 };
  const x = useMotionValue(0);
  const translateX = useSpring(useTransform(x, [-60, 60], [-14, 14]), springConfig);

  useEffect(() => {
    setMounted(true);
    const img = new window.Image();
    img.src = imageSrc;
  }, [imageSrc]);

  const updatePosition = useCallback(() => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const isSmall = window.innerWidth < 640;
    const cardWidth = isSmall ? 224 : 268;
    const center = rect.left + rect.width / 2;
    const rawLeft = center - cardWidth / 2;
    const minLeft = window.innerWidth >= 680 ? 256 : 16;
    const maxLeft = Math.max(minLeft, window.innerWidth - cardWidth - 16);
    const clampedLeft = Math.min(Math.max(rawLeft, minLeft), maxLeft);
    const placeBelow = rect.top < 200;

    setCoords({
      left: clampedLeft,
      top: rect.bottom + 12,
      bottom: window.innerHeight - rect.top + 12,
      placeBelow,
    });
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    updatePosition();
    window.addEventListener("scroll", updatePosition, { passive: true });
    window.addEventListener("resize", updatePosition, { passive: true });
    return () => {
      window.removeEventListener("scroll", updatePosition);
      window.removeEventListener("resize", updatePosition);
    };
  }, [isOpen, updatePosition]);

  const handleOpen = useCallback(() => {
    updatePosition();
    setIsOpen(true);
  }, [updatePosition]);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    x.set(0);
  }, [x]);

  const handleMouseMove = (event: React.MouseEvent<HTMLSpanElement>) => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const offsetFromCenter = event.clientX - (rect.left + rect.width / 2);
    x.set(Math.max(-60, Math.min(60, offsetFromCenter)));
  };

  return (
    <span
      ref={triggerRef}
      tabIndex={0}
      onMouseEnter={handleOpen}
      onMouseLeave={handleClose}
      onMouseMove={handleMouseMove}
      onFocus={handleOpen}
      onBlur={handleClose}
      onClick={() => (isOpen ? handleClose() : handleOpen())}
      className={cn(
        "relative inline-block cursor-pointer font-medium text-neutral-900 dark:text-white",
        "underline decoration-dotted underline-offset-[4px] decoration-neutral-400 dark:decoration-neutral-500",
        "hover:decoration-neutral-900 dark:hover:decoration-white transition-colors duration-200",
        "focus:outline-none focus-visible:ring-1 focus-visible:ring-neutral-400 rounded-xs",
        className
      )}
    >
      {children}

      {mounted &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <span
                style={{
                  left: coords.left,
                  ...(coords.placeBelow ? { top: coords.top } : { bottom: coords.bottom }),
                }}
                className="pointer-events-none fixed z-50 block"
              >
                <motion.span
                  initial={{ opacity: 0, y: coords.placeBelow ? -12 : 14, scale: 0.72 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: {
                      type: "spring",
                      stiffness: 270,
                      damping: 20,
                    },
                  }}
                  exit={{
                    opacity: 0,
                    y: coords.placeBelow ? -8 : 10,
                    scale: 0.78,
                    transition: { duration: 0.14 },
                  }}
                  style={{
                    x: translateX,
                  }}
                  className="block w-56 sm:w-[268px] rounded-xl border border-neutral-200/90 dark:border-neutral-700/80 bg-white dark:bg-zinc-900 p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.2)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.75)]"
                >
                  <img
                    src={imageSrc}
                    alt={alt}
                    className="block w-full aspect-[16/10] rounded-lg object-cover select-none"
                  />
                </motion.span>
              </span>
            )}
          </AnimatePresence>,
          document.body
        )}
    </span>
  );
}
