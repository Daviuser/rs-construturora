"use client";
import { useEffect, useState } from "react";

export function useTypewriter(words: string[], speed = 55, pause = 1600) {
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0, n = words[0].length, erasing = true, t: ReturnType<typeof setTimeout>;
    const tick = () => {
      if (erasing) {
        n--; setText(words[i].slice(0, n));
        if (n <= 0) { erasing = false; i = (i + 1) % words.length; }
        t = setTimeout(tick, speed / 1.8);
      } else {
        n++; setText(words[i].slice(0, n));
        if (n >= words[i].length) { erasing = true; t = setTimeout(tick, pause); return; }
        t = setTimeout(tick, speed);
      }
    };
    t = setTimeout(tick, pause);
    return () => clearTimeout(t);
  }, [words, speed, pause]);
  return text;
}
