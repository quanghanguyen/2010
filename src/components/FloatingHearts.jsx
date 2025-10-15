// src/components/FloatingHearts.jsx
import { useEffect, useState } from "react";

export default function FloatingHearts() {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setHearts((prev) => [
        ...prev,
        { id: Date.now(), left: Math.random() * 100 },
      ]);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute text-pink-400 text-2xl animate-float"
          style={{
            left: `${heart.left}%`,
            bottom: 0,
          }}
        >
          💕
        </div>
      ))}
    </>
  );
}
