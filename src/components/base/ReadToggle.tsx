/** @jsxImportSource preact */
import { Book, LoaderCircle, PauseCircle, PlayCircle } from "lucide-preact";
import { useAudioManager } from "@hooks";
import { cnWith, cn } from "@utils";

import siteConfig from "site.config";
import { background } from "@/styles/presets";

export default function BlogAudioPlayer({
  ttsAudio = "",
  class: className,
  ...props
}) {
  if (!ttsAudio) return null;

  const { status, toggle } = useAudioManager(ttsAudio);

  const Icon =
    status === "loading"
      ? LoaderCircle
      : status === "playing"
        ? PauseCircle
        : PlayCircle;

  const label =
    status === "loading" ? "Loading" : status === "playing" ? "Pause" : "Play";

  if (status === "error") return null;

  return (
    <div
      class={cnWith({
        background: "panel",
        extra: [
          "flex w-full flex-wrap items-center justify-between gap-3",
          "rounded-lg border px-4 py-3",
          "sm:flex-nowrap",
          status === "playing"
            ? "sticky-section z-50 h-fit px-4 py-3 lg:sticky"
            : "",
          [className],
        ],
      })}
      {...props}
    >
      <div class="flex items-center gap-3">
        <Book class="text-primary size-5" />
        <div class="flex flex-col">
          <span class="text-base-content text-sm leading-tight font-medium">
            Listen to this article
          </span>
          <span class="text-base-content/50 text-xs">
            Powered by {siteConfig.site.title} TTS
          </span>
        </div>
      </div>

      <button
        onClick={toggle}
        class="btn btn-sm btn-outline gap-2"
        aria-label="Toggle audio playback"
        disabled={status === "error"}
      >
        <Icon class={status === "loading" ? "size-4 animate-spin" : "size-4"} />
        <span class="text-xs">{label}</span>
      </button>
    </div>
  );
}
