"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState<number>(0);

  return (
    <div className="flex flex-col gap-2 items-center justify-center">
      Count: {count}
      <button
        onClick={() => setCount((prev) => prev + 1)}
        className="border-2 border-white rounded-md px-2 py-1 cursor-pointer"
      >
        Increment
      </button>
    </div>
  );
}
