import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { uiAudio } from '../utils/audio';

type IdleClipId = 'idle-calm' | 'idle-blink' | 'idle-think';
type ClipId = 'wave' | IdleClipId;

interface ClipConfig {
  id: ClipId;
  webm: string;
  mp4: string;
  weight?: number;
}

const CLIPS: ClipConfig[] = [
  {
    id: 'wave',
    webm: 'assets/avatar/wave.webm',
    mp4: 'assets/avatar/wave.mp4',
  },
  {
    id: 'idle-calm',
    webm: 'assets/avatar/idle-calm.webm',
    mp4: 'assets/avatar/idle-calm.mp4',
    weight: 0.48,
  },
  {
    id: 'idle-blink',
    webm: 'assets/avatar/idle-blink.webm',
    mp4: 'assets/avatar/idle-blink.mp4',
    weight: 0.30,
  },
  {
    id: 'idle-think',
    webm: 'assets/avatar/idle-think.webm',
    mp4: 'assets/avatar/idle-think.mp4',
    weight: 0.22,
  },
];

const IDLE_CLIPS = CLIPS.filter((c): c is ClipConfig & { id: IdleClipId; weight: number } =>
  c.id !== 'wave'
);

const POSTER_WEBP = 'assets/avatar/poster.webp';
const WAVE_COOLDOWN_MS = 4000;

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

interface LivingAvatarProps {
  alt: string;
}

export const LivingAvatar: React.FC<LivingAvatarProps> = ({ alt }) => {
  const reducedMotion = usePrefersReducedMotion();
  const [isPaused, setIsPaused] = useState(false);
  const [activeClip, setActiveClip] = useState<ClipId | null>(null);
  const [isVisible, setIsVisible] = useState(true);

  const containerRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<Record<ClipId, HTMLVideoElement | null>>({
    wave: null,
    'idle-calm': null,
    'idle-blink': null,
    'idle-think': null,
  });

  const activeClipRef = useRef<ClipId | null>(null);
  const lastIdleRef = useRef<IdleClipId>('idle-calm');
  const hasLeftViewportRef = useRef(false);
  const hasPlayedInitialWaveRef = useRef(false);
  const pendingWaveRef = useRef(false);
  const lastWaveAtRef = useRef(0);
  const mountedRef = useRef(true);
  const motionDisabledRef = useRef(reducedMotion || isPaused);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const motionDisabled = reducedMotion || isPaused;
  motionDisabledRef.current = motionDisabled;

  const pickNextIdle = useCallback((): IdleClipId => {
    // Only consider clips that already have frame data decoded to avoid gaps
    const readyPool = IDLE_CLIPS.filter((clip) => {
      const el = videoRefs.current[clip.id];
      return el && el.readyState >= 2;
    });

    const pool = readyPool.length > 0 ? readyPool : IDLE_CLIPS;
    if (pool.length === 1) return pool[0].id;

    // Prevent special idle variants from repeating back-to-back
    const prev = lastIdleRef.current;
    const candidates =
      prev === 'idle-calm' ? pool : pool.filter((clip) => clip.id !== prev);

    const activePool = candidates.length > 0 ? candidates : pool;
    const totalWeight = activePool.reduce((sum, c) => sum + c.weight, 0);
    let r = Math.random() * totalWeight;
    for (const candidate of activePool) {
      r -= candidate.weight;
      if (r <= 0) return candidate.id;
    }
    return activePool[0].id;
  }, []);

  const startClip = useCallback(
    (clipId: ClipId) => {
      if (!mountedRef.current || motionDisabledRef.current) return;
      const el = videoRefs.current[clipId];
      if (!el) return;

      if (el.readyState >= 1) {
        try {
          el.currentTime = 0;
        } catch {
          // ignore seek errors prior to metadata
        }
      }

      const playPromise = el.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            if (!mountedRef.current || motionDisabledRef.current) {
              el.pause();
              return;
            }
            if (clipId === 'wave') {
              pendingWaveRef.current = false;
            }
            activeClipRef.current = clipId;
            setActiveClip(clipId);
            if (clipId !== 'wave') {
              lastIdleRef.current = clipId;
            }
          })
          .catch(() => {
            // Autoplay blocked or aborted: keep static poster visible cleanly
            if (clipId !== 'idle-calm') {
              activeClipRef.current = null;
              setActiveClip(null);
            }
          });
      } else {
        if (clipId === 'wave') {
          pendingWaveRef.current = false;
        }
        activeClipRef.current = clipId;
        setActiveClip(clipId);
        if (clipId !== 'wave') {
          lastIdleRef.current = clipId;
        }
      }
    },
    []
  );

  const triggerWave = useCallback(
    (manual = false) => {
      if (reducedMotion) return;
      if (manual && isPaused) {
        motionDisabledRef.current = false;
        setIsPaused(false);
      } else if (motionDisabledRef.current) {
        return;
      }

      lastWaveAtRef.current = Date.now();
      pendingWaveRef.current = true;
      startClip('wave');
    },
    [isPaused, reducedMotion, startClip]
  );

  // Park and rewind inactive video elements at frame 0 after a clip change
  useEffect(() => {
    for (const clip of CLIPS) {
      if (clip.id === activeClip) continue;
      const el = videoRefs.current[clip.id];
      if (!el) continue;
      if (!el.paused) el.pause();
      if (el.readyState >= 1 && el.currentTime > 0.05) {
        try {
          el.currentTime = 0;
        } catch {
          // ignore
        }
      }
    }
  }, [activeClip]);

  // Pause all clips when user pauses, enables reduced motion, scrolls offscreen, or hides tab
  useEffect(() => {
    if (motionDisabled || !isVisible) {
      for (const clip of CLIPS) {
        const el = videoRefs.current[clip.id];
        if (el && !el.paused) el.pause();
      }
      if (motionDisabled) {
        activeClipRef.current = null;
        setActiveClip(null);
      }
      return;
    }

    // Resumed & visible: continue or start idle if nothing active
    if (!activeClipRef.current && hasPlayedInitialWaveRef.current) {
      startClip(pickNextIdle());
    } else if (activeClipRef.current) {
      const currentEl = videoRefs.current[activeClipRef.current];
      if (currentEl && currentEl.paused) {
        currentEl.play().catch(() => {});
      }
    }
  }, [isVisible, motionDisabled, pickNextIdle, startClip]);

  // Tab visibility guard
  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        for (const clip of CLIPS) {
          const el = videoRefs.current[clip.id];
          if (el && !el.paused) el.pause();
        }
      } else if (document.visibilityState === 'visible' && isVisible && !motionDisabled) {
        const current = activeClipRef.current;
        if (current) {
          videoRefs.current[current]?.play().catch(() => {});
        }
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, [isVisible, motionDisabled]);

  // Trigger wave on initial viewport view AND whenever user scrolls away and returns
  useEffect(() => {
    const target = containerRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') {
      if (!hasPlayedInitialWaveRef.current && !motionDisabled) {
        hasPlayedInitialWaveRef.current = true;
        triggerWave(false);
      }
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (!entry.isIntersecting || entry.intersectionRatio < 0.05) {
          setIsVisible(false);
          if (hasPlayedInitialWaveRef.current) {
            hasLeftViewportRef.current = true;
          }
          return;
        }

        if (entry.intersectionRatio >= 0.35) {
          setIsVisible(true);
          if (motionDisabled) return;

          if (!hasPlayedInitialWaveRef.current) {
            hasPlayedInitialWaveRef.current = true;
            triggerWave(false);
            return;
          }

          if (hasLeftViewportRef.current) {
            hasLeftViewportRef.current = false;
            const elapsed = Date.now() - lastWaveAtRef.current;
            if (elapsed >= WAVE_COOLDOWN_MS) {
              triggerWave(false);
            } else if (!activeClipRef.current) {
              startClip(pickNextIdle());
            }
          }
        }
      },
      { threshold: [0, 0.05, 0.35, 0.7] }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [motionDisabled, pickNextIdle, startClip, triggerWave]);

  const handleClipEnded = (endedId: ClipId) => {
    if (endedId !== activeClipRef.current || motionDisabled || !isVisible) return;
    const nextIdle = pickNextIdle();
    startClip(nextIdle);
  };

  const handleWaveCanPlay = () => {
    if (!motionDisabled && isVisible && pendingWaveRef.current) {
      startClip('wave');
    }
  };

  const handleReplayClick = () => {
    if (reducedMotion) return;
    uiAudio.playSelect();
    triggerWave(true);
  };

  const handleTogglePause = () => {
    uiAudio.playToggle();
    setIsPaused((prev) => !prev);
  };

  return (
    <div ref={containerRef} className="relative shrink-0 self-start sm:self-center">
      {/* Main Interactive Portrait Frame (click to replay greeting) */}
      <button
        type="button"
        onClick={handleReplayClick}
        onMouseEnter={() => uiAudio.playHover()}
        disabled={reducedMotion}
        aria-label={
          reducedMotion
            ? alt
            : `${alt} — click to replay greeting animation`
        }
        title={reducedMotion ? alt : 'Click to wave'}
        className={`group relative block w-[140px] sm:w-[164px] aspect-[10/9] rounded-[18px] p-[3px] shadow-md transition-transform duration-200 ${
          reducedMotion
            ? 'cursor-default'
            : 'cursor-pointer hover:scale-[1.015] active:scale-[0.99]'
        }`}
        style={{ background: 'var(--gh-avatar-ring)' }}
      >
        <div className="relative w-full h-full rounded-[15px] overflow-hidden bg-[#182032]">
          {/* Base crisp poster matching exact frame-0 geometry (visible on load & reduced-motion) */}
          <img
            src={POSTER_WEBP}
            alt={alt}
            width={400}
            height={360}
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
          />

          {/* Pre-mounted video pool clipped tightly inside frame */}
          {!reducedMotion &&
            CLIPS.map((clip) => {
              const isActive = activeClip === clip.id && !isPaused;
              return (
                <video
                  key={clip.id}
                  ref={(el) => {
                    videoRefs.current[clip.id] = el;
                  }}
                  muted
                  playsInline
                  preload="auto"
                  disablePictureInPicture
                  disableRemotePlayback
                  poster={POSTER_WEBP}
                  aria-hidden="true"
                  onEnded={() => handleClipEnded(clip.id)}
                  onCanPlay={clip.id === 'wave' ? handleWaveCanPlay : undefined}
                  className={`absolute inset-0 w-full h-full object-cover select-none pointer-events-none ${
                    isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
                  }`}
                >
                  <source src={clip.webm} type="video/webm" />
                  <source src={clip.mp4} type="video/mp4" />
                </video>
              );
            })}
        </div>
      </button>

      {/* Active Research Status Dot */}
      <span
        title="Active Research · Open to Collaborations"
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-1 -right-1 z-20 w-6 h-6 rounded-full bg-[var(--gh-surface)] border border-[var(--gh-border)] flex items-center justify-center shadow"
      >
        <span className="w-3 h-3 rounded-full bg-[var(--gh-green)]" />
      </span>

      {/* WCAG 2.2.2 Pause / Play control for continuous (>5s) portrait motion */}
      {!reducedMotion && (
        <button
          type="button"
          onClick={handleTogglePause}
          onMouseEnter={() => uiAudio.playHover()}
          aria-label={isPaused ? 'Play avatar animation' : 'Pause avatar animation'}
          title={isPaused ? 'Play avatar animation' : 'Pause avatar animation'}
          className="absolute -bottom-1 -left-1 z-20 w-6 h-6 rounded-full bg-[var(--gh-surface)] hover:bg-[var(--gh-control-hover)] border border-[var(--gh-border)] text-[var(--gh-muted)] hover:text-[var(--gh-text)] flex items-center justify-center shadow transition-colors cursor-pointer"
        >
          {isPaused ? <Play size={11} className="translate-x-[0.5px]" /> : <Pause size={11} />}
        </button>
      )}
    </div>
  );
};
