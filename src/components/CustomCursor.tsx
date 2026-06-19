import React, { useEffect, useState, useRef } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [trail, setTrail] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [rotation, setRotation] = useState(0);
  const lastMousePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Hide default cursor in CSS
    const style = document.createElement("style");
    style.innerHTML = `
      @media (min-width: 768px) {
        body, a, button, [role="button"], input, select, textarea {
          cursor: none !important;
        }
      }
    `;
    document.head.appendChild(style);

    const onMouseMove = (e: MouseEvent) => {
      setIsVisible(true);
      const { clientX, clientY } = e;
      setPosition({ x: clientX, y: clientY });

      // Calculate simple velocity for rotation
      const dx = clientX - lastMousePos.current.x;
      const dy = clientY - lastMousePos.current.y;
      const angle = Math.atan2(dy, dx) * (180 / Math.PI);
      if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
        setRotation(angle);
      }
      lastMousePos.current = { x: clientX, y: clientY };
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    const onMouseDown = () => {
      setIsClicked(true);
    };

    const onMouseUp = () => {
      setIsClicked(false);
    };

    // Attach hover listeners to buttons, links, etc.
    const addHoverListeners = () => {
      const clickables = document.querySelectorAll(
        'a, button, [role="button"], input[type="submit"], input[type="button"], select, .clickable-hover'
      );
      clickables.forEach((el) => {
        el.addEventListener("mouseenter", () => setIsHovered(true));
        el.addEventListener("mouseleave", () => setIsHovered(false));
      });
    };

    // Initial setup
    window.addEventListener("mousemove", onMouseMove);
    document.body.addEventListener("mouseleave", handleMouseLeave);
    document.body.addEventListener("mouseenter", handleMouseEnter);
    window.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mouseup", onMouseUp);

    addHoverListeners();

    // Readdress when DOM triggers changes (like tab switches)
    const observer = new MutationObserver(() => {
      addHoverListeners();
    });
    observer.observe(document.body, { childList: true, subtree: true });

    // Animate trail behind main cursor
    let trailAnimationFrameId: number;
    const updateTrail = () => {
      setTrail((prev) => {
        const dx = position.x - prev.x;
        const dy = position.y - prev.y;
        return {
          x: prev.x + dx * 0.25,
          y: prev.y + dy * 0.25,
        };
      });
      trailAnimationFrameId = requestAnimationFrame(updateTrail);
    };
    trailAnimationFrameId = requestAnimationFrame(updateTrail);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.body.removeEventListener("mouseleave", handleMouseLeave);
      document.body.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      cancelAnimationFrame(trailAnimationFrameId);
      observer.disconnect();
      document.head.removeChild(style);
    };
  }, [position.x, position.y]);

  if (!isVisible) return null;

  return (
    <>
      {/* 1. Main Coffee Bean Cursor */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-[9999] hidden md:block"
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%)`,
        }}
      >
        <div
          style={{
            transform: `rotate(${rotation + (isHovered ? 45 : 0)}deg) scale(${
              isClicked ? 0.8 : isHovered ? 1.4 : 1
            })`,
            transition: "transform 0.15s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
          }}
          className="w-7 h-9 flex items-center justify-center"
        >
          {/* Coffee Bean SVG */}
          <svg
            viewBox="0 0 100 120"
            className="w-full h-full drop-shadow-[0_2px_4px_rgba(74,53,37,0.3)]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Left half bean */}
            <path
              d="M50 5C22.4 5 5 29.6 5 60C5 90.4 22.4 115 50 115V5Z"
              fill={isHovered ? "#2A7996" : "#4A3525"}
            />
            {/* Right half bean */}
            <path
              d="M50 5C77.6 5 95 29.6 95 60C95 90.4 77.6 115 50 115V5Z"
              fill={isHovered ? "#3594B7" : "#5C4230"}
            />
            {/* S-curve division crease in the bean with warm cream color */}
            <path
              d="M50 5C45 25 35 35 50 60C65 85 55 95 50 115"
              stroke="#FDFBF7"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </div>
      </div>

      {/* 2. Soft Trail Cursor Ripple */}
      <div
        className="fixed top-0 left-0 pointer-events-none z-[9998] hidden md:block"
        style={{
          transform: `translate3d(${trail.x}px, ${trail.y}px, 0) translate(-50%, -50%)`,
        }}
      >
        <div
          style={{
            borderColor: isHovered ? "rgba(42, 121, 150, 0.4)" : "rgba(133, 111, 92, 0.3)",
            transform: `scale(${isHovered ? 2.2 : isClicked ? 3.0 : 1.2})`,
            transition: "transform 0.25s ease-out, border-color 0.2s ease",
            opacity: isClicked ? 0.1 : 0.7,
          }}
          className="w-9 h-9 rounded-full border-2 border-dashed bg-transparent"
        />
      </div>

      {/* 3. Ripple Ring Click Effect */}
      {isClicked && (
        <div
          className="fixed top-0 left-0 pointer-events-none z-[9997] hidden md:block"
          style={{
            transform: `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%)`,
          }}
        >
          <div className="w-14 h-14 rounded-full border border-[#2A7996] animate-ping opacity-60 bg-[#2A7996]/5" />
        </div>
      )}
    </>
  );
}
