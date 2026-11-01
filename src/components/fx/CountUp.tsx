"use client";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef } from "react";
import { ease } from "@/src/components/motion";

type CountUpProps = {
  from?: number;
  to: number;
  locale: string;
  suffix?: string;
  // text shown once counting ends, e.g. a range like "10–25 ms"
  done?: string;
  duration?: number;
};

// Counts from `from` to `to` the first time it scrolls into view
const CountUp = ({ from = 0, to, locale, suffix = "", done, duration = 1.8 }: CountUpProps) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const fmt = useMemo(() => new Intl.NumberFormat(locale), [locale]);
  const finalText = done ?? fmt.format(to) + suffix;

  useEffect(() => {
    const el = ref.current;
    if (!inView || !el) return;
    if (reduce) {
      el.textContent = finalText;
      return;
    }
    const controls = animate(from, to, {
      duration,
      ease: ease as [number, number, number, number],
      onUpdate: (v) => {
        el.textContent = fmt.format(Math.round(v)) + suffix;
      },
      onComplete: () => {
        el.textContent = finalText;
      },
    });
    return () => controls.stop();
  }, [inView, reduce, from, to, suffix, duration, fmt, finalText]);

  return (
    <span ref={ref} dir="ltr" className="tabular-nums">
      {fmt.format(from) + suffix}
    </span>
  );
};
export default CountUp;
