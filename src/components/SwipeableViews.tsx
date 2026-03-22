import React, { useRef, useState } from "react";

interface SwipeableViewsProps {
  index: number;
  onChangeIndex: (index: number) => void;
  children: React.ReactNode;
}

export const SwipeableViews: React.FC<SwipeableViewsProps> = ({
  index,
  onChangeIndex,
  children,
}) => {
  const childArray = React.Children.toArray(children);
  const containerRef = useRef<HTMLDivElement>(null);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchDelta, setTouchDelta] = useState(0);
  const [isSwiping, setIsSwiping] = useState(false);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
    setIsSwiping(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStart === null) return;
    setTouchDelta(e.touches[0].clientX - touchStart);
  };

  const handleTouchEnd = () => {
    if (!isSwiping) return;
    const threshold = 50;
    if (touchDelta < -threshold && index < childArray.length - 1) {
      onChangeIndex(index + 1);
    } else if (touchDelta > threshold && index > 0) {
      onChangeIndex(index - 1);
    }
    setTouchStart(null);
    setTouchDelta(0);
    setIsSwiping(false);
  };

  return (
    <div
      ref={containerRef}
      style={{ overflow: "hidden", position: "relative" }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div
        style={{
          display: "flex",
          transition: isSwiping ? "none" : "transform 0.3s ease",
          transform: `translateX(calc(-${index * 100}% + ${isSwiping ? touchDelta : 0}px))`,
        }}
      >
        {childArray.map((child, i) => (
          <div key={i} style={{ minWidth: "100%", flexShrink: 0 }}>
            {child}
          </div>
        ))}
      </div>
    </div>
  );
};
