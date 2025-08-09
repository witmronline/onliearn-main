/** @jsxImportSource preact */
import { useEffect, useRef, useState } from "preact/hooks";

// Global registry to pause all other audio players when one starts
const globalAudioRefs = new Set();

export function useAudioManager(src, options = {}) {
  const audioRef = useRef(null);
  const [status, setStatus] = useState("idle");

  const {
    autoPlay = false,
    volume = 1,
    resumeFrom = 0,
    onPlay,
    onPause,
    onError,
  } = options;

  useEffect(() => {
    // --- Cleanup previous audio instance ---
    const prev = audioRef.current;
    if (prev) {
      prev.pause();
      globalAudioRefs.delete(prev);
    }

    // --- Setup new audio ---
    const audio = new Audio();
    audioRef.current = audio;

    audio.src = src || "";
    audio.volume = volume;
    audio.preload = "auto";
    setStatus("loading");

    if (resumeFrom > 0) {
      audio.currentTime = resumeFrom;
    }

    // --- Internal state updates ---
    const handleCanPlay = () => setStatus("paused");
    const handlePlay = () => {
      // Pause all other global players
      globalAudioRefs.forEach((ref) => {
        if (ref !== audio && !ref.paused) ref.pause();
      });

      globalAudioRefs.add(audio);
      setStatus("playing");
      onPlay?.();
    };

    const handlePause = () => {
      setStatus("paused");
      onPause?.();
    };

    const handleTimeUpdate = () => {
      setStatus(audio.paused ? "paused" : "playing");
    };

    const handleError = () => {
      setStatus("error");
      onError?.(audio.error);
    };

    const handleVisibility = () => {
      if (document.hidden && !audio.paused) {
        audio.pause();
      }
    };

    // --- Add listeners ---
    audio.addEventListener("canplaythrough", handleCanPlay);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("error", handleError);
    audio.addEventListener("timeupdate", handleTimeUpdate);

    document.addEventListener("visibilitychange", handleVisibility);

    // --- Auto-play if specified ---
    if (autoPlay && src) {
      audio
        .play()
        .then(() => setStatus("playing"))
        .catch(() => setStatus("paused"));
    }

    // --- Cleanup ---
    return () => {
      audio.pause();
      globalAudioRefs.delete(audio);

      audio.removeEventListener("canplaythrough", handleCanPlay);
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("error", handleError);
      audio.removeEventListener("timeupdate", handleTimeUpdate);

      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [src]);

  // --- Controls ---
  return {
    audioRef,
    status,

    play: () => audioRef.current?.play(),
    pause: () => audioRef.current?.pause(),
    toggle: () =>
      audioRef.current?.paused
        ? audioRef.current.play()
        : audioRef.current.pause(),

    seek: (time) => {
      if (!audioRef.current) return;

      const wasPlaying = !audioRef.current.paused;
      audioRef.current.currentTime = time;

      if (wasPlaying && audioRef.current.paused) {
        audioRef.current
          .play()
          .then(() => setStatus("playing"))
          .catch(() => setStatus("paused"));
      }
    },

    setVolume: (v) => {
      if (audioRef.current) audioRef.current.volume = v;
    },

    isPlaying: status === "playing",
  };
}
