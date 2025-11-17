import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div className="flex justify-center" >
    <button className="bg-[#333333]" onClick={() => setCount((c) => c + 1)}>
      Count: {count}
    </button>
    </div>
  );
}
