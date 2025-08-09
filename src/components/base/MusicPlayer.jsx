/** @jsxImportSource preact */
import { useEffect, useState, useRef } from "preact/hooks";
import { useAudioManager } from "@hooks";
import SubscribeForm from "../forms/SubscribeForm";
import {
  Play, Pause, SkipBack, SkipForward, Info, MoreHorizontal,
  Music2, User, AudioLines, Clock,
} from "lucide-preact";
import { cnWith } from "@utils";

const STORAGE_KEY = "music-player-state";
const POSITION_KEY = "musicPlayerPosition";
const MINIMIZED_KEY = "musicPlayerMinimized";

const iconComponents = [Music2, User, AudioLines, Clock];

let hasUserInteracted = false;
if (typeof window !== "undefined") {
  window.addEventListener("click", () => {
    hasUserInteracted = true;
  }, { once: true });
}

export default function MusicPlayer() {
  const [songs, setSongs] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isClient, setIsClient] = useState(false);
  const [resumeReady, setResumeReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  const dragOffset = useRef({ x: 0 });
  const dragRef = useRef(null);

  const width = isMinimized ? 60 : 380;
  const height = isMinimized ? 60 : 140;
  const padding = 10;

  const [position, setPosition] = useState({
    x: padding,
    y: 0,
  });

  const currentSong = songs[currentIndex] || null;

  const { audioRef, play, toggle, seek, isPlaying } = useAudioManager(
    currentSong?.url ?? null, { autoPlay: false }
  );

  const clampX = (x) =>
    Math.max(padding, Math.min(window.innerWidth - width - padding, x));
  const clampY = () => window.innerHeight - height - padding;

  useEffect(() => {
    const savedPos = localStorage.getItem(POSITION_KEY);
    const savedMin = localStorage.getItem(MINIMIZED_KEY);

    if (savedPos) {
      try {
        const { x } = JSON.parse(savedPos);
        setPosition({ x: clampX(x), y: clampY() });
      } catch {}
    } else {
      setPosition({ x: padding, y: clampY() });
    }

    if (savedMin === "true") setIsMinimized(true);
    setTimeout(() => setHasMounted(true), 10);
  }, []);

  useEffect(() => {
    localStorage.setItem(POSITION_KEY, JSON.stringify({ x: position.x }));
  }, [position.x]);

  useEffect(() => {
    const audio = audioRef?.current;
    if (!audio) return;

    const update = () => {
      setDuration(audio.duration || 0);
      setProgress((audio.currentTime / (audio.duration || 1)) * 100);
    };

    audio.addEventListener("timeupdate", update);
    audio.addEventListener("loadedmetadata", update);
    return () => {
      audio.removeEventListener("timeupdate", update);
      audio.removeEventListener("loadedmetadata", update);
    };
  }, [currentSong?.url]);

  useEffect(() => {
    fetch("/api/tracks")
      .then((res) => res.json())
      .then((tracks) => {
        setSongs(tracks);
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          try {
            const { index = 0, playing = false } = JSON.parse(saved);
            if (index >= 0 && index < tracks.length) {
              setCurrentIndex(index);
              if (playing && hasUserInteracted) {
                setTimeout(() => play(), 200);
              } else if (playing) {
                setResumeReady(true);
              }
            }
          } catch {}
        }
      });
  }, []);

  useEffect(() => {
    if (!resumeReady) return;
    const handler = () => {
      setResumeReady(false);
      play();
    };
    window.addEventListener("click", handler, { once: true });
    return () => window.removeEventListener("click", handler);
  }, [resumeReady]);

  useEffect(() => setIsClient(true), []);

  useEffect(() => {
    if (!isClient || !songs.length) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      index: currentIndex, playing: isPlaying,
    }));
  }, [currentIndex, isPlaying]);

  const onChange = (e) => {
    if (!duration) return;
    seek((duration * Number(e.target.value)) / 100);
  };

  const handleDragStart = (e) => {
    if (e.button !== 0) return;
    setIsDragging(true);
    dragOffset.current = {
      x: e.clientX - dragRef.current.getBoundingClientRect().left,
    };
  };

  const handleDragging = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const newX = clampX(e.clientX - dragOffset.current.x);
    setPosition({ x: newX, y: clampY() });
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    localStorage.setItem(POSITION_KEY, JSON.stringify({ x: clampX(position.x) }));
  };

  const tryToggle = async () => {
    if (!audioRef.current) return;
    try {
      isPlaying ? toggle() : await play();
    } catch {
      refreshTracksAndRetry();
    }
  };

  const refreshTracksAndRetry = async () => {
    try {
      const res = await fetch("/api/tracks");
      const fresh = await res.json();
      setSongs(fresh);
      if (fresh[currentIndex]) {
        setCurrentIndex(currentIndex);
        setTimeout(() => play(), 100);
      }
    } catch (e) {
      console.error("Refresh failed", e);
    }
  };

  if (!isClient || !currentSong) return null;

  return (
    <div
      ref={dragRef}
      onMouseDown={handleDragStart}
      onMouseMove={handleDragging}
      onMouseUp={handleDragEnd}
      style={{
        position: "fixed",
        left: `${position.x}px`,
        top: `${clampY()}px`,
        width,
        height,
        zIndex: 9999,
        transform: hasMounted ? "scale(1)" : "scale(0.95)",
        opacity: hasMounted ? 1 : 0,
        transition: "all 0.3s ease",
        cursor: isDragging ? "grabbing" : "grab",
      }}
    >
      {isMinimized ? (
        <button
          onClick={() => {
            setIsMinimized(false);
            localStorage.setItem(MINIMIZED_KEY, "false");
          }}
          class="btn btn-circle btn-primary"
        >
          <Play class="size-5" />
        </button>
      ) : (
        <div
          class={cnWith({
            base: [
              "bg-base-100 border border-base-300/40 rounded-xl px-3 py-2 shadow-xl",
              "transition-all w-full h-full flex flex-col justify-between",
            ],
          })}
        >
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <button onClick={() => setExpanded((e) => !e)} class="btn btn-xs btn-ghost sm:hidden">
                <MoreHorizontal class="size-4" />
              </button>
              <button onClick={() => setCurrentIndex((i) => (i - 1 + songs.length) % songs.length)} class="btn btn-xs btn-ghost">
                <SkipBack class="size-4" />
              </button>
              <button onClick={tryToggle} class="btn btn-sm btn-primary">
                {isPlaying ? <Pause class="size-4" /> : <Play class="size-4" />}
              </button>
              <button onClick={() => setCurrentIndex((i) => (i + 1) % songs.length)} class="btn btn-xs btn-ghost">
                <SkipForward class="size-4" />
              </button>
              <button class="btn btn-xs btn-ghost" popovertarget="info-popover" style="anchor-name: --anchor-1">
                <Info class="size-4" />
              </button>
            </div>

            <div class="hidden sm:flex flex-1 flex-col px-3">
              <p class="text-sm font-medium truncate text-base-content/80">{currentSong.title}</p>
              <input
                type="range"
                min="0"
                max="100"
                value={progress}
                onChange={onChange}
                step="1"
                class="range range-xs range-primary w-full"
              />
            </div>

            <button
              onClick={() => {
                setIsMinimized(true);
                localStorage.setItem(MINIMIZED_KEY, "true");
              }}
              class="btn btn-xs btn-ghost text-xs"
            >
              Minimize
            </button>
          </div>

          <div
            class="dropdown menu rounded-box bg-base-100 text-base-content w-[92vw] p-4 text-sm shadow-md sm:w-max"
            popover
            id="info-popover"
            style="position-anchor: --anchor-1"
          >
            <div class="space-y-8 px-4 py-6">
              {["Title", "Artist", "Genre", "Duration"].map((label, i) => {
                const Icon = iconComponents[i];
                return (
                  <div key={label} class="flex items-center justify-between gap-3">
                    <div class="flex items-center gap-2 text-base-content/70">
                      <Icon class="size-4" />
                      <span>{label}</span>
                    </div>
                    <span class="text-right font-medium">
                      {label === "Title" && currentSong.title}
                      {label === "Artist" && (currentSong.artist || "Unknown")}
                      {label === "Genre" && (currentSong.genre || "Unknown")}
                      {label === "Duration" && `${Math.floor(duration / 60)}:${String(Math.floor(duration % 60)).padStart(2, "0")}`}
                    </span>
                  </div>
                );
              })}
              <div class="border border-base-300 rounded-box bg-base-200/40 p-4">
                <p class="mb-3 max-w-md text-sm text-base-content/80">
                  Want more exclusive tracks? Enter your email to get private access.
                </p>
                <SubscribeForm currentSong={currentSong} class="w-full" />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}