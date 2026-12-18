export type Drum = "kick" | "snare" | "hat";

const tau = 2 * Math.PI;

// A fixed rate keeps the noise filters and drum pitches consistent across devices.
function synthesize(context: AudioContext, drum: Drum) {
  const rate = 44100;
  const duration = { kick: 0.48, snare: 0.32, hat: 0.16 }[drum];
  const buffer = context.createBuffer(1, Math.ceil(rate * duration), rate);
  const samples = buffer.getChannelData(0);
  let previous = 0;
  let smoothed = 0;

  for (let i = 0; i < samples.length; i++) {
    const t = i / rate;
    const noise = 2 * Math.random() - 1;
    const attack = 1 - Math.exp(-2400 * t);

    if (drum === "kick") {
      // The skin settles near 52 Hz. The second harmonic carries on phone speakers.
      const phase = tau * (52 * t + 3 * (1 - Math.exp(-42 * t)));
      const body = Math.sin(phase) + 0.28 * Math.sin(2 * phase);
      samples[i] = attack * (0.56 * body * Math.exp(-14 * t) + 0.09 * noise * Math.exp(-280 * t));
    } else if (drum === "snare") {
      const shell = Math.sin(tau * 185 * t) + 0.45 * Math.sin(tau * 332 * t);
      smoothed += 0.48 * (noise - smoothed);
      samples[i] = attack * (0.27 * shell * Math.exp(-35 * t) + 0.55 * smoothed * Math.exp(-21 * t));
    } else {
      // Short, inharmonic resonances over high-passed noise for a closed hi-hat.
      const metal = Math.sin(tau * 6173 * t) + Math.sin(tau * 8231 * t) + Math.sin(tau * 9781 * t);
      samples[i] = attack * (0.14 * (noise - previous) + 0.022 * metal) * Math.exp(-47 * t);
      previous = noise;
    }
  }
  return buffer;
}

export function createDrums() {
  const context = new AudioContext({ latencyHint: "interactive" });
  const sounds = {
    kick: synthesize(context, "kick"),
    snare: synthesize(context, "snare"),
    hat: synthesize(context, "hat")
  };
  // Round off peaks on simultaneous hits without a compressor's look-ahead delay.
  const output = context.createWaveShaper();
  output.curve = Float32Array.from({ length: 1025 }, (_, i) => 0.85 * Math.tanh((i - 512) / 400));
  output.connect(context.destination);
  let disposed = false;

  return {
    async play(drum: Drum): Promise<void> {
      if (disposed) return;
      if (context.state !== "running") await context.resume();
      if (disposed) return;
      const hit = context.createBufferSource();
      hit.buffer = sounds[drum];
      if (drum !== "kick") hit.playbackRate.value = 0.985 + Math.random() * 0.03;
      hit.connect(output);
      hit.onended = () => hit.disconnect();
      hit.start();
    },
    dispose(): void {
      if (disposed) return;
      disposed = true;
      output.disconnect();
      void context.close();
    }
  };
}
