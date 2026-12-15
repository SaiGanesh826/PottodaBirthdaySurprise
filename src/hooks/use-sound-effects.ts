import { useCallback, useEffect, useRef, useState } from "react";

type SoundKind = "pop" | "magic" | "paper" | "transition" | "final";

export function useSoundEffects() {
  const [muted, setMuted] = useState(false);
  const contextRef = useRef<AudioContext | null>(null);

  const play = useCallback(
    (kind: SoundKind) => {
      if (muted || typeof window === "undefined") return;
      const AudioContextCtor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextCtor) return;
      const context = contextRef.current ?? new AudioContextCtor();
      contextRef.current = context;
      if (context.state === "suspended") {
        void context.resume();
      }
      const now = context.currentTime;

      if (kind === "pop") {
        const osc = context.createOscillator();
        const gain = context.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(260, now);
        osc.frequency.exponentialRampToValueAtTime(65, now + 0.16);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.connect(gain);
        gain.connect(context.destination);
        osc.start(now);
        osc.stop(now + 0.16);
        return;
      }

      if (kind === "magic" || kind === "final") {
        const notes = kind === "final" ? [523.25, 659.25, 783.99, 1046.5] : [440, 554.37, 659.25, 880];
        notes.forEach((freq, idx) => {
          const osc = context.createOscillator();
          const gain = context.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now + idx * 0.08);
          gain.gain.setValueAtTime(0.09, now + idx * 0.08);
          gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.55);
          osc.connect(gain);
          gain.connect(context.destination);
          osc.start(now + idx * 0.08);
          osc.stop(now + idx * 0.08 + 0.55);
        });
        return;
      }

      const osc = context.createOscillator();
      const gain = context.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(kind === "paper" ? 210 : 330, now);
      osc.frequency.exponentialRampToValueAtTime(kind === "paper" ? 390 : 520, now + 0.35);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      osc.connect(gain);
      gain.connect(context.destination);
      osc.start(now);
      osc.stop(now + 0.35);
    },
    [muted],
  );

  return { muted, setMuted, play };
}

export function useAmbientMusic(globalMuted: boolean) {
  const [playing, setPlaying] = useState(false);
  const contextRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  useEffect(() => {
    if (gainRef.current && contextRef.current) {
      gainRef.current.gain.setValueAtTime(globalMuted ? 0 : 0.045, contextRef.current.currentTime);
    }
  }, [globalMuted]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
      if (contextRef.current) void contextRef.current.close();
    };
  }, []);

  const toggle = useCallback(async () => {
    if (typeof window === "undefined") return;
    const AudioContextCtor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextCtor) return;

    if (!contextRef.current) {
      const ctx = new AudioContextCtor();
      const masterGain = ctx.createGain();
      masterGain.gain.value = globalMuted ? 0 : 0.045;
      masterGain.connect(ctx.destination);
      contextRef.current = ctx;
      gainRef.current = masterGain;

      const melody = [
        392.0, 392.0, 440.0, 392.0, 523.25, 493.88,
        392.0, 392.0, 440.0, 392.0, 587.33, 523.25,
        392.0, 392.0, 783.99, 659.25, 523.25, 493.88, 440.0,
        698.46, 698.46, 659.25, 523.25, 587.33, 523.25,
      ];
      let step = 0;
      const playStep = () => {
        if (!contextRef.current || contextRef.current.state !== "running" || !gainRef.current) return;
        const freq = melody[step % melody.length];
        step += 1;
        const now = contextRef.current.currentTime;
        const osc = contextRef.current.createOscillator();
        const noteGain = contextRef.current.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now);
        noteGain.gain.setValueAtTime(0.001, now);
        noteGain.gain.linearRampToValueAtTime(0.65, now + 0.04);
        noteGain.gain.exponentialRampToValueAtTime(0.001, now + 0.68);
        osc.connect(noteGain);
        noteGain.connect(gainRef.current);
        osc.start(now);
        osc.stop(now + 0.7);
      };

      playStep();
      timerRef.current = window.setInterval(playStep, 620);
      setPlaying(true);
      return;
    }

    if (playing) {
      await contextRef.current.suspend();
      setPlaying(false);
    } else {
      await contextRef.current.resume();
      setPlaying(true);
    }
  }, [playing, globalMuted]);

  return { playing, toggle };
}
