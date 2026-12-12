"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Music } from "lucide-react";


interface SynthNodes {
  ctx: AudioContext;
  masterGain: GainNode;
  sources: AudioScheduledSourceNode[];
};

const AUDIO_FILE_PATH = "/audio/ambience-senja.mp3";
const FADE_IN_SECONDS = 1.5;

export function AmbienceAudioToggle() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const fadeIntervalRef = useRef<number | null>(null);
  const synthRef = useRef<SynthNodes | null>(null);

  const stopMp3 = useCallback(() => {
    if (fadeIntervalRef.current !== null) {
      window.clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = null;
    }
    if (audioElRef.current) {
      audioElRef.current.pause();
      audioElRef.current.currentTime = 0;
    }
  }, []);

  const stopSynth = useCallback(() => {
    const synth = synthRef.current;
    if (!synth) return;

    const { ctx, masterGain, sources } = synth;
    const now = ctx.currentTime;

    try {
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(masterGain.gain.value, now);
      masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.45);
    } catch {
      // Ignore if context already closed
    }

    window.setTimeout(() => {
      sources.forEach((src) => {
        try {
          src.stop();
        } catch {
          // Ignore already-stopped nodes
        }
      });
      void ctx.close();
    }, 500);

    synthRef.current = null;
  }, []);

  const startProceduralHillAmbience = useCallback(async () => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext; })
        .webkitAudioContext;

    const ctx = new AudioCtx();
    if (ctx.state === "suspended") {
      await ctx.resume();
    }

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.gain.linearRampToValueAtTime(
      0.34,
      ctx.currentTime + FADE_IN_SECONDS
    );
    masterGain.connect(ctx.destination);

    // 1. Pink Noise Buffer (4-second seamless hill-breeze texture)
    const bufferSize = ctx.sampleRate * 4;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);

    let b0 = 0,
      b1 = 0,
      b2 = 0,
      b3 = 0,
      b4 = 0,
      b5 = 0,
      b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.969 * b2 + white * 0.153852;
      b3 = 0.8665 * b3 + white * 0.3104856;
      b4 = 0.55 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.016898;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.05;
      b6 = white * 0.115926;
    }

    const windSource = ctx.createBufferSource();
    windSource.buffer = noiseBuffer;
    windSource.loop = true;

    const windFilter = ctx.createBiquadFilter();
    windFilter.type = "lowpass";
    windFilter.frequency.setValueAtTime(340, ctx.currentTime);
    windFilter.Q.setValueAtTime(0.85, ctx.currentTime);

    const windLfo = ctx.createOscillator();
    windLfo.type = "sine";
    windLfo.frequency.setValueAtTime(0.11, ctx.currentTime);

    const windLfoGain = ctx.createGain();
    windLfoGain.gain.setValueAtTime(160, ctx.currentTime);
    windLfo.connect(windLfoGain);
    windLfoGain.connect(windFilter.frequency);

    const windGain = ctx.createGain();
    windGain.gain.setValueAtTime(0.65, ctx.currentTime);

    windSource.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(masterGain);

    // 2. Soft distant foliage rustle
    const leafSource = ctx.createBufferSource();
    leafSource.buffer = noiseBuffer;
    leafSource.loop = true;
    leafSource.playbackRate.setValueAtTime(0.82, ctx.currentTime);

    const leafFilter = ctx.createBiquadFilter();
    leafFilter.type = "bandpass";
    leafFilter.frequency.setValueAtTime(760, ctx.currentTime);
    leafFilter.Q.setValueAtTime(1.4, ctx.currentTime);

    const leafLfo = ctx.createOscillator();
    leafLfo.type = "sine";
    leafLfo.frequency.setValueAtTime(0.065, ctx.currentTime);

    const leafLfoGain = ctx.createGain();
    leafLfoGain.gain.setValueAtTime(0.055, ctx.currentTime);

    const leafGain = ctx.createGain();
    leafGain.gain.setValueAtTime(0.1, ctx.currentTime);
    leafLfo.connect(leafLfoGain);
    leafLfoGain.connect(leafGain.gain);

    leafSource.connect(leafFilter);
    leafFilter.connect(leafGain);
    leafGain.connect(masterGain);

    // 3. Subtle warm dusk harmonic bed
    const padFilter = ctx.createBiquadFilter();
    padFilter.type = "lowpass";
    padFilter.frequency.setValueAtTime(310, ctx.currentTime);

    const padGain = ctx.createGain();
    padGain.gain.setValueAtTime(0.028, ctx.currentTime);
    padFilter.connect(padGain);
    padGain.connect(masterGain);

    const oscRoot = ctx.createOscillator();
    oscRoot.type = "sine";
    oscRoot.frequency.setValueAtTime(146.83, ctx.currentTime);

    const oscFifth = ctx.createOscillator();
    oscFifth.type = "sine";
    oscFifth.frequency.setValueAtTime(220.0, ctx.currentTime);

    oscRoot.connect(padFilter);
    oscFifth.connect(padFilter);

    const sources: AudioScheduledSourceNode[] = [
      windSource,
      windLfo,
      leafSource,
      leafLfo,
      oscRoot,
      oscFifth,
    ];
    sources.forEach((src) => src.start());

    synthRef.current = { ctx, masterGain, sources };
  }, []);

  const startMp3WithFade = useCallback(async (): Promise<boolean> => {
    try {
      const probe = await fetch(AUDIO_FILE_PATH, { method: "HEAD" });
      const contentType = probe.headers.get("content-type") ?? "";
      if (!probe.ok || !contentType.includes("audio")) {
        return false;
      }

      if (!audioElRef.current) {
        const audio = new Audio(AUDIO_FILE_PATH);
        audio.loop = true;
        audio.preload = "auto";
        audioElRef.current = audio;
      }

      const audio = audioElRef.current;
      audio.volume = 0;
      await audio.play();

      const targetVolume = 0.42;
      const steps = 30;
      const stepMs = (FADE_IN_SECONDS * 1000) / steps;
      let currentStep = 0;

      fadeIntervalRef.current = window.setInterval(() => {
        currentStep += 1;
        const progress = Math.min(1, currentStep / steps);
        audio.volume = progress * targetVolume;
        if (progress >= 1 && fadeIntervalRef.current !== null) {
          window.clearInterval(fadeIntervalRef.current);
          fadeIntervalRef.current = null;
        }
      }, stepMs);

      return true;
    } catch {
      return false;
    }
  }, []);

  const handleToggle = useCallback(async () => {
    if (isLoading) return;

    if (isPlaying) {
      stopMp3();
      stopSynth();
      setIsPlaying(false);
      return;
    }

    setIsLoading(true);
    try {
      const mp3Started = await startMp3WithFade();
      if (!mp3Started) {
        await startProceduralHillAmbience();
      }
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    } finally {
      setIsLoading(false);
    }
  }, [
    isLoading,
    isPlaying,
    startMp3WithFade,
    startProceduralHillAmbience,
    stopMp3,
    stopSynth,
  ]);

  useEffect(() => {
    return () => {
      stopMp3();
      stopSynth();
    };
  }, [stopMp3, stopSynth]);

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={isPlaying}
      title={isPlaying ? "Matikan suara senja" : "Putar suara senja"}
      aria-label={
        isPlaying ? "Matikan suara ambience senja" : "Putar suara ambience senja"
      }
      className={`nadika-glass group inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full transition-all duration-300 ${
        isPlaying
          ? "border-[#E5A052]/60 text-[#E5A052]"
          : "text-[#F4EFE6]/85 hover:border-[#E5A052]/55 hover:text-[#E5A052]"
      }`}
    >
      {isPlaying ? (
        <span
          aria-hidden="true"
          className="flex h-4 items-end justify-center gap-[2.5px]"
        >
          <span className="animate-sound-bar-1 h-3 w-[2px] rounded-full bg-[#E5A052]" />
          <span className="animate-sound-bar-2 h-4 w-[2px] rounded-full bg-[#F4EFE6]" />
          <span className="animate-sound-bar-3 h-2.5 w-[2px] rounded-full bg-[#E5A052]" />
          <span className="animate-sound-bar-4 h-3.5 w-[2px] rounded-full bg-[#F4EFE6]" />
        </span>
      ) : (
        <Music
          className="h-4 w-4 transition-transform duration-300 group-hover:scale-110"
          strokeWidth={1.5}
        />
      )}
    </button>
  );
};
