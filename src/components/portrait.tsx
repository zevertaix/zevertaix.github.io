"use client";

import { m, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import Image from "next/image";
import { useEffect } from "react";
import { profile } from "@/data/profile";
import { asset } from "@/lib/site";

/** How far the frame drifts, in pixels. Keep it below the 16px gap (-inset-4) so it never covers the photo. */
const REACH = 11;
const spring = { stiffness: 90, damping: 18, mass: 0.6 };

/** Square portrait with a green frame that follows the mouse a little. */
export function Portrait({ preload = false }: { preload?: boolean }) {
  const reducedMotion = useReducedMotion();
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const x = useSpring(targetX, spring);
  const y = useSpring(targetY, spring);

  useEffect(() => {
    if (reducedMotion) return;
    const follow = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      targetX.set((event.clientX / window.innerWidth - 0.5) * 2 * REACH);
      targetY.set((event.clientY / window.innerHeight - 0.5) * 2 * REACH);
    };
    const settle = () => {
      targetX.set(0);
      targetY.set(0);
    };
    window.addEventListener("pointermove", follow, { passive: true });
    document.documentElement.addEventListener("pointerleave", settle);
    return () => {
      window.removeEventListener("pointermove", follow);
      document.documentElement.removeEventListener("pointerleave", settle);
      settle();
    };
  }, [reducedMotion, targetX, targetY]);

  return (
    <div className="relative">
      <Image
        src={asset(profile.portrait.src)}
        alt={profile.portrait.alt}
        width={profile.portrait.width}
        height={profile.portrait.height}
        preload={preload}
        className="aspect-square w-full rounded-2xl object-cover"
      />
      <m.div aria-hidden="true" data-portrait-frame style={{ x, y }} className="pointer-events-none absolute -inset-4 rounded-[28px] border-2 border-accent" />
    </div>
  );
}
