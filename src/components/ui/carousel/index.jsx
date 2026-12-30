"use client";
import React, { useState, useEffect, useCallback, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const CarouselContext = React.createContext({});

export function Carousel({
  opts = {},
  loop: loopProp,
  autoplay: autoplayProp,
  autoplayInterval,
  orientation = "horizontal",
  className,
  children,
  ...props
}) {
  const loop = loopProp ?? opts.loop ?? true;
  const autoplay = autoplayProp ?? opts.autoplay ?? false;
  const interval = autoplayInterval ?? opts.interval ?? 4000;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [count, setCount] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(null);

  const next = useCallback(() => {
    setCurrentIndex((prev) => {
      if (prev < count - 1) return prev + 1;
      return loop ? 0 : prev;
    });
  }, [count, loop]);

  const prev = useCallback(() => {
    setCurrentIndex((prev) => {
      if (prev > 0) return prev - 1;
      return loop ? count - 1 : prev;
    });
  }, [count, loop]);

  const goTo = useCallback(
    (index) => {
      if (index >= 0 && index < count) setCurrentIndex(index);
    },
    [count]
  );

  useEffect(() => {
    if (!autoplay || paused || count <= 1) return;
    const timer = setInterval(next, interval);
    return () => clearInterval(timer);
  }, [autoplay, paused, count, interval, next]);

  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 40) {
      if (delta > 0) next();
      else prev();
    }
    touchStartX.current = null;
  };

  return (
    <CarouselContext.Provider
      value={{
        currentIndex,
        setCurrentIndex,
        count,
        setCount,
        next,
        prev,
        goTo,
        canScrollPrev: loop || currentIndex > 0,
        canScrollNext: loop || currentIndex < count - 1,
      }}
    >
      <div
        role="region"
        aria-roledescription="carousel"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={cn(
          "relative w-full select-none overflow-hidden rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40",
          className
        )}
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  );
}

export function CarouselContent({ className, children, ...props }) {
  const { currentIndex, setCount } = React.useContext(CarouselContext);
  const itemsCount = React.Children.count(children);

  useEffect(() => {
    setCount(itemsCount);
  }, [itemsCount, setCount]);

  return (
    <div className="w-full overflow-hidden">
      <div
        className={cn("flex transition-transform duration-500 ease-out", className)}
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        {...props}
      >
        {children}
      </div>
    </div>
  );
}

export function CarouselItem({ className, children, ...props }) {
  return (
    <div
      role="group"
      aria-roledescription="slide"
      className={cn("min-w-full shrink-0 grow-0", className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function CarouselPrevious({ className, ...props }) {
  const { prev, canScrollPrev } = React.useContext(CarouselContext);
  return (
    <button
      type="button"
      disabled={!canScrollPrev}
      onClick={prev}
      aria-label="Previous slide"
      className={cn(
        "absolute left-3 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full",
        "border border-border bg-background/85 text-foreground shadow-sm backdrop-blur-sm transition-colors",
        "hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40",
        className
      )}
      {...props}
    >
      <ChevronLeft className="h-4 w-4" />
    </button>
  );
}

export function CarouselNext({ className, ...props }) {
  const { next, canScrollNext } = React.useContext(CarouselContext);
  return (
    <button
      type="button"
      disabled={!canScrollNext}
      onClick={next}
      aria-label="Next slide"
      className={cn(
        "absolute right-3 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full",
        "border border-border bg-background/85 text-foreground shadow-sm backdrop-blur-sm transition-colors",
        "hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40",
        className
      )}
      {...props}
    >
      <ChevronRight className="h-4 w-4" />
    </button>
  );
}

export function CarouselIndicators({ className, ...props }) {
  const { count, currentIndex, goTo } = React.useContext(CarouselContext);
  if (count <= 1) return null;

  return (
    <div
      className={cn("absolute bottom-3.5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5", className)}
      {...props}
    >
      {Array.from({ length: count }).map((_, idx) => (
        <button
          key={idx}
          type="button"
          aria-label={`Go to slide ${idx + 1}`}
          aria-current={idx === currentIndex ? "true" : undefined}
          onClick={() => goTo(idx)}
          className={cn(
            "h-1.5 rounded-full transition-all duration-200",
            idx === currentIndex
              ? "w-5 bg-primary"
              : "w-1.5 bg-muted-foreground/40 hover:bg-muted-foreground/70"
          )}
        />
      ))}
    </div>
  );
}

export default Carousel;
