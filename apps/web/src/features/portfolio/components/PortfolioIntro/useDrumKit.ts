import { useEffect, useRef, useState } from "react";

export type DrumVoice = "kick" | "snare" | "hat" | "crash" | "ride" | "tom" | "floor";

function createKit(context: AudioContext) {
  // Soft-limit overlapping hits and leave headroom for the rest of the device audio.
  const output = context.createWaveShaper();
  output.curve = Float32Array.from({ length: 1025 }, (_, i) => 0.6 * Math.tanh(i / 512 - 1));
  output.connect(context.destination);

  const noise = context.createBuffer(1, Math.ceil(context.sampleRate * 2.5), context.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = 2 * Math.random() - 1;
  const lastHit = new Map<DrumVoice, number>();

  function hit(voice: DrumVoice) {
    const now = context.currentTime;
    if (now - (lastHit.get(voice) ?? -1) < 0.04) return;
    lastHit.set(voice, now);
    const velocity = 0.85 + Math.random() * 0.15;

    function strike(source: AudioScheduledSourceNode, level: number, seconds: number, filter?: BiquadFilterNode) {
      const envelope = context.createGain();
      envelope.gain.setValueAtTime(0, now);
      envelope.gain.linearRampToValueAtTime(level * velocity, now + 0.002);
      envelope.gain.exponentialRampToValueAtTime(0.0001, now + seconds);
      if (filter) source.connect(filter).connect(envelope);
      else source.connect(envelope);
      envelope.connect(output);
      source.start(now);
      source.stop(now + seconds);
    }

    function tone(from: number, to: number, level: number, seconds: number) {
      const source = context.createOscillator();
      source.frequency.setValueAtTime(from, now);
      source.frequency.exponentialRampToValueAtTime(to, now + Math.min(seconds / 2, 0.075));
      strike(source, level, seconds);
    }

    function rattle(type: BiquadFilterType, hz: number, level: number, seconds: number) {
      const source = context.createBufferSource();
      source.buffer = noise;
      source.playbackRate.value = 0.97 + Math.random() * 0.06;
      const filter = context.createBiquadFilter();
      filter.type = type;
      filter.frequency.value = hz;
      strike(source, level, seconds, filter);
    }

    switch (voice) {
      case "kick":
        tone(143, 49, 0.94, 0.58);
        tone(235, 98, 0.26, 0.11);
        rattle("bandpass", 2800, 0.36, 0.038);
        break;
      case "tom":
        tone(177, 107, 0.72, 0.68);
        tone(281, 169, 0.32, 0.32);
        rattle("bandpass", 1800, 0.3, 0.065);
        break;
      case "floor":
        tone(109, 73, 0.76, 1.02);
        tone(171, 116, 0.33, 0.54);
        rattle("bandpass", 1250, 0.32, 0.085);
        break;
      case "snare":
        tone(242, 181, 0.56, 0.24);
        tone(362, 324, 0.2, 0.14);
        rattle("bandpass", 3200, 0.91, 0.34);
        break;
      case "ride":
        rattle("bandpass", 5100, 0.48, 0.055);
        rattle("highpass", 4700, 0.17, 1.55);
        for (const hz of [961, 1523, 2489, 3997]) {
          tone(hz, hz * 0.998, 0.06, 1.12);
        }
        break;
      case "hat":
      case "crash": {
        const crash = voice === "crash";
        const tail = crash ? 2.35 : 0.16;
        rattle("highpass", crash ? 4200 : 7800, crash ? 0.4 : 0.32, tail);
        // Inharmonic partials add a short metallic ring to the noise.
        for (const hz of [3389, 4751, 6367, 8533]) {
          tone(hz, hz * 0.996, 0.048, tail * 0.44);
        }
        break;
      }
    }
  }

  return { context, output, hit };
}

type DrumKit = ReturnType<typeof createKit>;

export function useDrumKit() {
  const [status, setStatus] = useState<"off" | "on" | "unavailable">("off");
  const kit = useRef<DrumKit | null>(null);

  function release() {
    const active = kit.current;
    kit.current = null;
    if (!active) return;
    active.output.disconnect();
    void active.context.close().catch(() => {});
  }

  useEffect(() => release, []);

  async function resume(active: DrumKit, voice?: DrumVoice) {
    try {
      if (active.context.state !== "running") await active.context.resume();
      if (kit.current === active && voice) active.hit(voice);
    } catch {
      // A previous session may finish resuming after mute or unmount.
      if (kit.current !== active) return;
      release();
      setStatus("unavailable");
    }
  }

  function toggle() {
    if (kit.current) {
      release();
      setStatus("off");
      return;
    }
    let context: AudioContext | undefined;
    try {
      context = new AudioContext();
      kit.current = createKit(context);
      setStatus("on");
      void resume(kit.current);
    } catch {
      void context?.close().catch(() => {});
      setStatus("unavailable");
    }
  }

  function play(voice: DrumVoice) {
    if (kit.current) void resume(kit.current, voice);
  }

  return { enabled: status === "on", unavailable: status === "unavailable", toggle, play };
}
