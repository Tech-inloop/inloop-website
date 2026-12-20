"use client";

import { useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { SCENES } from "@/components/home/ServiceScenes";
import { SCENE_MEDIA } from "@/data/placements";

/** A service's coloured panel with its little scene playing while it is on screen (same scenes as the homepage, with other work in them). */
export default function ServiceScene({ href, className = "" }) {
  const ref = useRef(null);
  const seen = useInView(ref, { amount: 0.35 });
  const still = useReducedMotion();
  const sc = SCENES[href];
  if (!sc) return null;
  const { bg, ink, Scene } = sc;
  return (
    <div ref={ref} aria-hidden="true" style={{ background: bg, color: ink }} className={`relative overflow-hidden [container-type:size] ${className}`}>
      <Scene play={seen && !still} media={SCENE_MEDIA.page} />
    </div>
  );
}
