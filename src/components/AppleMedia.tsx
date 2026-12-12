import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';

interface AppleImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export const AppleImage: React.FC<AppleImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
  loading = 'lazy',
}) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-[#1d1d1f] via-[#121214] to-black text-[#86868b] p-6 text-center ${className}`}
      >
        <span className="text-sm font-medium tracking-tight">{fallbackLabel || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

interface AppleVideoProps {
  src: string;
  mobileSrc?: string;
  poster: string;
  alt: string;
  className?: string;
  loop?: boolean;
  showControls?: boolean;
  autoPlayInView?: boolean;
  active?: boolean;
  onEnded?: () => void;
}

export const AppleVideo: React.FC<AppleVideoProps> = ({
  src,
  mobileSrc,
  poster,
  alt,
  className = '',
  loop = false,
  showControls = false,
  autoPlayInView = true,
  active = true,
  onEnded,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isMobile, setIsMobile] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
    return window.matchMedia('(max-width: 767px)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const effectiveSrc = isMobile && mobileSrc ? mobileSrc : src;

  useEffect(() => {
    setVideoFailed(false);
    setHasEnded(false);
  }, [effectiveSrc]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !autoPlayInView || videoFailed) return;

    if (!active) {
      video.pause();
      setIsPlaying(false);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && active) {
            if (!hasEnded) {
              const p = video.play();
              if (p && typeof p.then === 'function') {
                p.then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
              }
            }
          } else {
            video.pause();
            setIsPlaying(false);
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [active, autoPlayInView, hasEnded, videoFailed, effectiveSrc]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (hasEnded) {
      video.currentTime = 0;
      setHasEnded(false);
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
      return;
    }
    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  if (videoFailed) {
    return <AppleImage src={poster} alt={alt} className={className} />;
  }

  return (
    <div className="relative w-full h-full">
      <video
        ref={videoRef}
        key={effectiveSrc}
        src={effectiveSrc}
        poster={poster}
        muted
        playsInline
        loop={loop}
        preload="metadata"
        aria-label={alt}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => {
          setIsPlaying(false);
          setHasEnded(true);
          onEnded?.();
        }}
        onError={() => setVideoFailed(true)}
        className={className}
      />
      {showControls && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={hasEnded ? `Replay ${alt}` : isPlaying ? `Pause ${alt}` : `Play ${alt}`}
          className="absolute bottom-5 right-5 z-20 flex h-11 w-11 items-center justify-center rounded-full apple-glass-pill text-white border border-white/15 hover:bg-white/20 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#2997ff]"
        >
          {hasEnded ? (
            <RotateCcw className="h-4 w-4" />
          ) : isPlaying ? (
            <Pause className="h-4 w-4 fill-current" />
          ) : (
            <Play className="h-4 w-4 fill-current ml-0.5" />
          )}
        </button>
      )}
    </div>
  );
};
