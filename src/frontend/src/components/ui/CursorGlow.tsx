import { useEffect, useRef } from "react";

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow) return;

    const handleMouseMove = (e: MouseEvent) => {
      glow.style.left = `${e.clientX - 150}px`;
      glow.style.top = `${e.clientY - 150}px`;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      ref={glowRef}
      className="fixed w-[300px] h-[300px] rounded-full pointer-events-none z-[1] opacity-20 mix-blend-screen"
      style={{
        background:
          "radial-gradient(circle, rgba(124,58,237,0.3) 0%, rgba(37,99,235,0.15) 40%, transparent 70%)",
        transition: "left 0.1s ease-out, top 0.1s ease-out",
      }}
      data-ocid="cursor_glow"
    />
  );
}
