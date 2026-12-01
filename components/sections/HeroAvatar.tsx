"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef } from "react";

const clamp = (n: number) => Math.max(-1, Math.min(1, n));

/*
 * Pseudo-3D avatar: a cut-out render layered over a frame and glow at different
 * depths, tilting toward the cursor. Entrance and idle motion live in globals.css.
 */
export default function HeroAvatar({ name }: { name: string }) {
  const ref = useRef<HTMLDivElement>(null);

  // pointer position relative to the avatar, from -1 to 1 on each axis
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const x = useSpring(px, { stiffness: 90, damping: 18 });
  const y = useSpring(py, { stiffness: 90, damping: 18 });

  const rotateY = useTransform(x, [-1, 1], [-14, 14]);
  const rotateX = useTransform(y, [-1, 1], [7, -7]);

  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = window.matchMedia("(pointer: fine)").matches;
    if (still || !mouse) return;

    const onMove = (e: PointerEvent) => {
      const box = ref.current?.getBoundingClientRect();
      if (!box) return;
      px.set(clamp((e.clientX - box.left - box.width / 2) / (window.innerWidth / 2)));
      py.set(clamp((e.clientY - box.top - box.height / 2) / (window.innerHeight / 2)));
    };
    const onLeave = () => {
      px.set(0);
      py.set(0);
    };

    window.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [px, py]);

  return (
    <div ref={ref} className="avatar-stage">
      <motion.div className="avatar-tilt" style={{ rotateX, rotateY }}>
        <div className="avatar-frame" aria-hidden="true" />
        <div className="avatar-glow" aria-hidden="true" />
        <div className="avatar-shadow" aria-hidden="true" />
        <div className="avatar-figure">
          <div className="avatar-enter">
            <Image
              src="/avatar.webp"
              alt={`3D cartoon of ${name} in glasses and an all-black outfit`}
              width={543}
              height={1600}
              sizes="(min-width: 1024px) 190px, 150px"
              loading="eager"
              className="avatar-img"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
