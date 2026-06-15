import { useState, useRef, useCallback } from "react";

interface SwipeCardProps {
  children: React.ReactNode;
  onSwipe: (direction: "left" | "right" | "up") => void;
}

export function SwipeCard({ children, onSwipe }: SwipeCardProps) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const startRef = useRef({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    setIsDragging(true);
    startRef.current = { x: e.clientX, y: e.clientY };
    if (cardRef.current) {
      cardRef.current.setPointerCapture(e.pointerId);
    }
  }, []);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - startRef.current.x;
    const dy = e.clientY - startRef.current.y;
    setOffset({ x: dx, y: dy });
  }, [isDragging]);

  const handlePointerUp = useCallback(() => {
    if (!isDragging) return;
    setIsDragging(false);

    const { x, y } = offset;
    const threshold = 80;

    if (x > threshold) {
      onSwipe("right");
    } else if (x < -threshold) {
      onSwipe("left");
    } else if (y < -threshold) {
      onSwipe("up");
    } else {
      setOffset({ x: 0, y: 0 });
      return;
    }

    setOffset({ x: 0, y: 0 });
  }, [isDragging, offset, onSwipe]);

  const getRotation = () => {
    const { x } = offset;
    return (x / 300) * 15;
  };

  const getBackground = () => {
    const { x, y } = offset;
    if (x > 80) return "rgba(4, 120, 87, 0.15)";
    if (x < -80) return "rgba(220, 38, 38, 0.15)";
    if (y < -80) return "rgba(217, 119, 6, 0.15)";
    return "white";
  };

  const getBorderColor = () => {
    const { x, y } = offset;
    if (x > 80) return "#047857";
    if (x < -80) return "#dc2626";
    if (y < -80) return "#d97706";
    return "#1c1917";
  };

  return (
    <div
      ref={cardRef}
      className="w-72 h-96 border-2 shadow-[6px_6px_0_0_#1c1917] flex flex-col items-center justify-center p-6 cursor-grab select-none touch-none"
      style={{
        transform: `translate(${offset.x}px, ${offset.y}px) rotate(${getRotation()}deg)`,
        backgroundColor: getBackground(),
        borderColor: getBorderColor(),
        transition: isDragging ? "none" : "transform 0.3s ease, background-color 0.3s ease, border-color 0.3s ease",
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      {children}
    </div>
  );
}
