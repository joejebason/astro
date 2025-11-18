import { useEffect, useState, useRef } from "react";

export default function StatCard({ value, suffix = "", label, barColor, start }) {
  const [count, setCount] = useState(0);
  const [animateBar, setAnimateBar] = useState(false);

  useEffect(() => {
    if (!start) return;

    // Trigger the left bar animation
    setAnimateBar(true);

    // Count animation
    let startNum = 0;
    const end = value;
    const duration = 2000;
    const stepTime = 10;
    const increment = end / (duration / stepTime);

    const timer = setInterval(() => {
      startNum += increment;
      if (startNum >= end) {
        startNum = end;
        clearInterval(timer);
      }
      setCount(Math.floor(startNum));
    }, stepTime);

    return () => clearInterval(timer);
  }, [start, value]);

  return (
    <div className="relative bg-white shadow-sm rounded-xl p-10 border overflow-hidden">
      
      {/* Animated left bar */}
      <div
        className={`absolute left-0 bottom-0 w-[14px] h-full transition-all duration-[900ms] ease-out`}
        style={{
          backgroundColor: barColor,
          transform: animateBar ? "translateY(0%)" : "translateY(100%)",
        }}
      ></div>

      <h2 className="text-5xl font-semibold relative z-10">
        {count}{suffix}
      </h2>

      <p className="text-lg text-gray-600 mt-6 relative z-10">
        {label}
      </p>
    </div>
  );
}
