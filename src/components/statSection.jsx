import StatCard from "./startCard.jsx";
import { useEffect, useState } from "react";

export default function StatsSection() {
  const stats = [
    { value: 8, suffix: "X", label: "more productive than human agents", barColor: "#004D40" },
    { value: 162, suffix: "%", label: "increase in CSAT scores", barColor: "#F5A3EB" },
    { value: 357, suffix: "%", label: "ROI on AI investment", barColor: "#A4C9FF" },
    { value: 84, suffix: "%", label: "automated resolution rate", barColor: "#FFE88C" },
  ];

  const [visibleIndex, setVisibleIndex] = useState(-1);

  useEffect(() => {
    let delay = 0;
    stats.forEach((_, i) => {
      setTimeout(() => {
        setVisibleIndex(i);
      }, delay);
      delay += 800; 
    });
  }, []);

  return (
    <section className="w-full py-20">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-6xl mx-auto px-6">
        {stats.map((item, i) => (
          <StatCard
            key={i}
            {...item}
            start={visibleIndex >= i}  
          />
        ))}
      </div>
    </section>
  );
}
