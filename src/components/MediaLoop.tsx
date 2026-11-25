/**
 * MediaLoop — Cloudinary media slideshow for portfolio cards.
 *
 * Requirements:
 * 1. Collapsed card:
 *    - Renders <video> of the first video: muted, playsInline, preload="metadata", no autoPlay.
 *    - src has #t=0.1 appended to display the first frame.
 *    - poster derived from the video ID: https://res.cloudinary.com/dblv5trjd/video/upload/f_auto,q_auto,so_0/{id}.jpg
 *    - Projects without video: renders first image, static.
 * 2. Expanded card:
 *    - The EXACT SAME video element plays immediately from the start without remounting or delay.
 *    - Next video is preloaded (preload="auto") while active video is playing.
 *    - Crossfade 400ms on advance (onEnded for video, 3s for image).
 *    - Single-video projects have loop attribute.
 * 3. Card closed:
 *    - pause(), currentTime = 0, returns to static initial frame without remounting.
 * 4. Inactive row or tab:
 *    - Paused when row is out of viewport (isPaused) or tab is hidden.
 * 5. prefers-reduced-motion or saveData:
 *    - Stationary frame only (no autoplay).
 * 6. onError:
 *    - Hides element to reveal the purple-to-peach gradient underneath.
 */

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  buildImageUrl,
  buildVideoPosterUrl,
  buildVideoUrl,
  type MediaItem,
} from "@/lib/cloudinary";

const IMAGE_DURATION_MS = 3000;
const CROSSFADE_MS = 400;

interface MediaLoopProps {
  items: MediaItem[];
  projectId: string;
  isActive: boolean;
  isPaused?: boolean;
}

/** Detect user preference for reduced motion or data saving. */
function useStaticMode() {
  const [isStatic, setIsStatic] = useState(() => {
    if (typeof window === "undefined") return true;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const saveData = (navigator as any).connection?.saveData === true;
    return reduced || saveData;
  });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const saveData = (navigator as any).connection?.saveData === true;
      setIsStatic(mq.matches || saveData);
    };
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return isStatic;
}

export function MediaLoop({
  items,
  projectId,
  isActive,
  isPaused = false,
}: MediaLoopProps) {
  const isStatic = useStaticMode();

  // Tab visibility detection
  const [isTabHidden, setIsTabHidden] = useState(false);
  useEffect(() => {
    const handler = () => setIsTabHidden(document.hidden);
    document.addEventListener("visibilitychange", handler);
    return () => document.removeEventListener("visibilitychange", handler);
  }, []);

  // Playback allowed only when card is active, row in viewport, tab visible, and not static mode
  const shouldPlay = isActive && !isPaused && !isTabHidden && !isStatic;

  const totalItems = items.length;
  const isSingleVideo = totalItems === 1 && items[0]?.type === "video";

  // Dual-slot ping-pong indices
  const [slotAIndex, setSlotAIndex] = useState(0);
  const [slotBIndex, setSlotBIndex] = useState(1);
  const [activeSlot, setActiveSlot] = useState<"A" | "B">("A");
  const [fading, setFading] = useState(false);

  const videoRefA = useRef<HTMLVideoElement>(null);
  const videoRefB = useRef<HTMLVideoElement>(null);

  // Advance callback for multi-item projects
  const advance = useCallback(() => {
    if (totalItems <= 1) return;

    setFading(true);

    if (activeSlot === "A") {
      // Slot B will become active
      const nextVid = videoRefB.current;
      if (nextVid) {
        nextVid.currentTime = 0;
        nextVid.play().catch(() => {});
      }
      setTimeout(() => {
        setActiveSlot("B");
        setFading(false);
        // Prepare Slot A for the item after Slot B
        const nextIdx = (slotBIndex + 1) % totalItems;
        setSlotAIndex(nextIdx);
      }, CROSSFADE_MS);
    } else {
      // Slot A will become active
      const nextVid = videoRefA.current;
      if (nextVid) {
        nextVid.currentTime = 0;
        nextVid.play().catch(() => {});
      }
      setTimeout(() => {
        setActiveSlot("A");
        setFading(false);
        // Prepare Slot B for the item after Slot A
        const nextIdx = (slotAIndex + 1) % totalItems;
        setSlotBIndex(nextIdx);
      }, CROSSFADE_MS);
    }
  }, [activeSlot, slotAIndex, slotBIndex, totalItems]);

  // Handle Card open / close (active state transitions)
  useEffect(() => {
    if (!isActive) {
      // Card is closed: pause, reset to stationary initial frame (0.1s), reset slots
      setActiveSlot("A");
      setSlotAIndex(0);
      setSlotBIndex(1);
      setFading(false);

      const vidA = videoRefA.current;
      if (vidA) {
        vidA.pause();
        try {
          vidA.currentTime = 0;
        } catch {}
      }

      const vidB = videoRefB.current;
      if (vidB) {
        vidB.pause();
        try {
          vidB.currentTime = 0;
        } catch {}
      }
    }
  }, [isActive]);

  // Handle Play / Pause based on shouldPlay.
  // Delay playback start by ~150ms during card expand animation so it plays smoothly from the stationary frame.
  useEffect(() => {
    const activeVideo = activeSlot === "A" ? videoRefA.current : videoRefB.current;
    if (!activeVideo) return undefined;

    if (shouldPlay) {
      const timer = setTimeout(() => {
        activeVideo.play().catch(() => {});
      }, 150);
      return () => {
        clearTimeout(timer);
      };
    }

    activeVideo.pause();
    return undefined;
  }, [shouldPlay, activeSlot]);

  // Image advance timer for image-only projects (e.g. jejakbumi)
  useEffect(() => {
    if (!shouldPlay || fading) return;

    const currentItem = activeSlot === "A" ? items[slotAIndex] : items[slotBIndex];
    if (currentItem?.type !== "image") return;

    const timer = setTimeout(advance, IMAGE_DURATION_MS);
    return () => clearTimeout(timer);
  }, [activeSlot, slotAIndex, slotBIndex, shouldPlay, fading, items, advance]);

  if (!items.length) {
    return null;
  }

  const itemA = items[slotAIndex];
  // Mount Slot B only if card is active and there are multiple items
  const itemB = isActive && totalItems > 1 ? items[slotBIndex] : undefined;

  let opacityA = 1;
  let opacityB = 0;

  if (activeSlot === "A") {
    opacityA = fading ? 0 : 1;
    opacityB = fading ? 1 : 0;
  } else {
    opacityA = fading ? 1 : 0;
    opacityB = fading ? 0 : 1;
  }

  return (
    <div className="media-loop-root" aria-hidden="true">
      {/* Slot A: persistent element (persists across active/inactive states without remount) */}
      {itemA && (
        <MediaSlotItem
          ref={videoRefA}
          item={itemA}
          opacity={opacityA}
          preload={isActive ? "auto" : "metadata"}
          loop={isSingleVideo}
          onEnded={() => {
            if (activeSlot === "A" && !isSingleVideo) advance();
          }}
        />
      )}

      {/* Slot B: preloaded next item during active playback */}
      {itemB && (
        <MediaSlotItem
          key={`${projectId}-slotB-${slotBIndex}`}
          ref={videoRefB}
          item={itemB}
          opacity={opacityB}
          preload="auto"
          loop={false}
          onEnded={() => {
            if (activeSlot === "B" && !isSingleVideo) advance();
          }}
        />
      )}
    </div>
  );
}

function MediaSlotItem({
  item,
  opacity,
  preload,
  loop,
  onEnded,
  ref,
}: {
  item: MediaItem;
  opacity: number;
  preload: "auto" | "metadata";
  loop: boolean;
  onEnded: () => void;
  ref: React.RefObject<HTMLVideoElement | null>;
}) {
  const commonStyle: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: "center",
    opacity,
    transition: `opacity ${CROSSFADE_MS}ms ease`,
  };

  const handleError = (e: React.SyntheticEvent<HTMLElement>) => {
    // Hide failed media element to allow parent's gradient background to show
    e.currentTarget.style.display = "none";
  };

  if (item.type === "video") {
    // Keep src permanently at #t=0.1 so the URL never mutates and the browser never reloads the media
    const videoUrl = `${buildVideoUrl(item.id)}#t=0.1`;
    const posterUrl = buildVideoPosterUrl(item.id);

    return (
      <video
        ref={ref}
        src={videoUrl}
        poster={posterUrl}
        preload={preload}
        loop={loop}
        muted
        playsInline
        style={commonStyle}
        onEnded={onEnded}
        onError={handleError}
      />
    );
  }

  return (
    <img
      className="media-loop-item"
      src={buildImageUrl(item.id)}
      alt=""
      loading="eager"
      style={commonStyle}
      onError={handleError}
    />
  );
}
