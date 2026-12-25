import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useCmsContent } from '@/hooks/useCmsContent';
import { ServiceTextOverlay } from './hero/ServiceTextOverlay';

export function HeroVideoSection() {
  const { getSectionText } = useCmsContent();
  const videoSrc = getSectionText('school-uniforms', 'hero_video', 'videoUrl', '/videos/teeszone-hero.mp4');
  const posterImage = getSectionText('school-uniforms', 'hero_video', 'posterImage', '/images/hero-school-students.jpg');
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    video.addEventListener('play', handlePlay);
    video.addEventListener('pause', handlePause);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          setIsPlaying(false);
        });
      }
    }

    return () => {
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('pause', handlePause);
    };
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          setIsPlaying(false);
        });
      }
    } else {
      video.pause();
    }
  };

  return (
    <section
      id="hero-video"
      aria-label="TeesZone school uniforms showcase video"
      className="video-section relative w-full max-w-none overflow-hidden bg-[#34010C]"
    >
      <div className="relative h-[235px] w-full max-w-none min-[375px]:h-[255px] min-[430px]:h-[285px] sm:h-[380px] md:h-[480px] lg:h-[580px] xl:h-[660px] 2xl:h-[740px]">
        <video
          ref={videoRef}
          src={videoSrc}
          poster={posterImage}
          autoPlay
          muted
          playsInline
          loop
          preload="metadata"
          className="video-element block h-full w-full max-w-none object-cover object-[50%_28%] lg:object-center"
        />

        {/* Lightened contrast scrim with reduced burgundy shade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(15,23,42,0.28)_0%,rgba(52,1,12,0.14)_52%,rgba(52,1,12,0.03)_100%)]"
        />

        {/* Minimal Play / Pause Icon Control — Bottom-Left (no background circle) */}
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={isPlaying ? 'Pause showcase video' : 'Play showcase video'}
          className="video-control absolute bottom-3 left-3 z-30 flex h-9 w-9 items-center justify-center bg-transparent text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.65)] transition-transform duration-200 hover:scale-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:bottom-5 sm:left-5 sm:h-10 sm:w-10"
        >
          {isPlaying ? (
            <Pause className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
          ) : (
            <Play className="ml-0.5 h-5 w-5 stroke-[1.5]" aria-hidden="true" />
          )}
        </button>

        {/* Cinematic Centered Service Text Overlay */}
        <ServiceTextOverlay isPlaying={isPlaying} />
      </div>
    </section>
  );
}
