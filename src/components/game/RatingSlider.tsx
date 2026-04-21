import React, { useRef, useCallback, useState, useEffect } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';

interface RatingSliderProps {
  value: number;
  min?: number;
  max?: number;
  onChange?: (value: number) => void;
  disabled?: boolean;
}

const RatingSlider: React.FC<RatingSliderProps> = ({ 
  value, 
  min = 0, 
  max = 10,
  onChange,
  disabled = false
}) => {
  const percentage = ((value - min) / (max - min)) * 100;
  const sliderRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
  const [isDragging, setIsDragging] = useState(false);

  // Only make slider interactive on mobile when onChange is provided
  const isInteractive = isMobile && onChange && !disabled;

  const updateValueFromPosition = useCallback((clientX: number) => {
    if (!sliderRef.current || !onChange) return;

    const rect = sliderRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, x / rect.width));
    const newValue = min + percentage * (max - min);

    // Round to nearest 0.1
    const roundedValue = Math.round(newValue * 10) / 10;
    onChange(roundedValue);
  }, [min, max, onChange]);

  const handleStart = useCallback((clientX: number) => {
    if (!isInteractive) return;
    setIsDragging(true);
    updateValueFromPosition(clientX);
  }, [isInteractive, updateValueFromPosition]);

  const handleMove = useCallback((clientX: number) => {
    if (!isDragging) return;
    updateValueFromPosition(clientX);
  }, [isDragging, updateValueFromPosition]);

  const handleEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Mouse events
  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    handleStart(e.clientX);
  };

  // Touch events
  const handleTouchStart = (e: React.TouchEvent) => {
    e.preventDefault();
    const touch = e.touches[0];
    handleStart(touch.clientX);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => handleMove(e.clientX);
    const handleTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      const touch = e.touches[0];
      handleMove(touch.clientX);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleEnd);
      window.addEventListener('touchmove', handleTouchMove, { passive: false });
      window.addEventListener('touchend', handleEnd);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleEnd);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleEnd);
    };
  }, [isDragging, handleMove, handleEnd]);

  return (
    <div className="w-full">
      <div className="flex justify-between text-xs text-muted-foreground mb-1 font-medium">
        <span>{min.toFixed(1)}</span>
        <span>{max.toFixed(1)}</span>
      </div>
      <div
        ref={sliderRef}
        className={`h-3 bg-muted rounded-full overflow-hidden relative ${isInteractive ? 'cursor-pointer touch-none' : ''}`}
        onMouseDown={isInteractive ? handleMouseDown : undefined}
        onTouchStart={isInteractive ? handleTouchStart : undefined}
      >
        <div
          className="h-full bg-primary transition-all duration-150 ease-out rounded-full"
          style={{ width: `${percentage}%` }}
        />
        {/* Tick marks */}
        <div className="absolute inset-0 flex justify-between px-1 pointer-events-none">
          {Array.from({ length: 11 }, (_, i) => (
            <div 
              key={i} 
              className="w-px h-full bg-background/30"
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default RatingSlider;
