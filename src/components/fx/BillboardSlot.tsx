"use client";
import dynamic from "next/dynamic";
import { useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import type { BillboardSlide } from "./Billboard3D";

// three.js is only downloaded once the card gets close to the viewport
const Billboard3D = dynamic(() => import("./Billboard3D"), { ssr: false });

type BillboardSlotProps = {
  slides: BillboardSlide[];
  rtl?: boolean;
  className?: string;
};

const BillboardSlot = ({ slides, rtl, className = "" }: BillboardSlotProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: "400px" });
  const visible = useInView(ref);
  const reduce = useReducedMotion() ?? false;

  return (
    <div ref={ref} className={className} aria-hidden>
      {near && <Billboard3D slides={slides} rtl={rtl} active={visible} reduce={reduce} />}
    </div>
  );
};
export default BillboardSlot;
