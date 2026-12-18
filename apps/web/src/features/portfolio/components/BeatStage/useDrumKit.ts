import { useEffect, useRef, useState } from "react";
import { createDrums, type Drum } from "./drums";

export const pads = [
  { key: "A", drum: "kick" }, { key: "S", drum: "snare" }, { key: "D", drum: "hat" }
] as const;

// One bar of sixteenths at 112 BPM. Only the short demo is sequenced.
const score: Drum[][] = [
  ["kick", "hat"], [], ["hat"], [], ["snare", "hat"], [], ["hat"], ["kick"],
  ["kick", "hat"], [], ["hat"], ["kick"], ["snare", "hat"], ["snare"], ["hat"], ["snare"]
];

export function useDrumKit() {
  const audio = useRef<ReturnType<typeof createDrums> | null>(null);
  const timers = useRef<number[]>([]);
  const [demo, setDemo] = useState(false);
  const [error, setError] = useState(false);
  const [hit, setHit] = useState<{ count: number; sounds: Drum[] }>({ count: 0, sounds: [] });

  function stop() {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
    setDemo(false);
  }

  useEffect(() => {
    const onHide = () => { if (document.hidden) stop(); };
    document.addEventListener("visibilitychange", onHide);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      timers.current.forEach(window.clearTimeout);
      audio.current?.dispose();
      audio.current = null;
    };
  }, []);

  async function strike(...sounds: Drum[]) {
    setHit(last => ({ count: last.count + 1, sounds }));
    try {
      const kit = audio.current ??= createDrums();
      await Promise.all(sounds.map(drum => kit.play(drum)));
      setError(false);
    } catch {
      stop();
      setError(true);
    }
  }

  function toggleDemo() {
    if (demo) return stop();
    const step = 60000 / (112 * 4);
    setDemo(true);
    score.forEach((sounds, i) => {
      if (i && sounds.length) timers.current.push(window.setTimeout(() => void strike(...sounds), i * step));
    });
    timers.current.push(window.setTimeout(stop, score.length * step));
    void strike(...score[0]);
  }

  return { demo, error, hit, toggleDemo, strike };
}
