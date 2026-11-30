import { useState, useEffect, useRef } from 'react';

const SCENES = [
  {
    num: '01',
    category: 'Product film',
    title: 'Goat Grenade',
    video: '/videos/goat_shot.mp4',
    poster: '/posters/goat_shot.webp',
    prompt: 'A cinematic launch for a high-intensity energy shot. Gritty, punchy, unhinged.',
    duration: 7000,
    tags: ['9:16 & 16:9', '4K Master', 'Color Graded']
  },
  {
    num: '02',
    category: 'Brand story',
    title: 'Khudse',
    video: 'https://sceneh.ai/videos/khudse.mp4',
    poster: '/posters/khudse.webp',
    prompt: 'An intimate brand film about building things with your own hands. Raw, warm, documentary feel.',
    duration: 7000,
    tags: ['Hindi Native', 'Organic Voice', 'Docu Cut']
  },
  {
    num: '03',
    category: 'Campaign',
    title: 'No Electricity',
    video: 'https://sceneh.ai/videos/no_electricity.mp4',
    poster: '/posters/no_electricity.webp',
    prompt: 'A comedy campaign about summer power cuts in suburban Mumbai. Chaos turns into an impromptu party.',
    duration: 7000,
    tags: ['Reels Format', 'Social Cutdown', 'Viral Hook']
  },
  {
    num: '04',
    category: 'Short film',
    title: 'Ghost Film',
    video: 'https://sceneh.ai/videos/ghost_film.mp4',
    poster: '/posters/ghost_film.webp',
    prompt: 'A surreal, dreamlike teaser where memories appear as glowing apparitions in an empty loft.',
    duration: 7000,
    tags: ['Cinematic', 'Surreal FX', 'Soundtrack Sync']
  },
  {
    num: '05',
    category: 'Explainer',
    title: 'Psychology',
    video: 'https://sceneh.ai/videos/pyschology_1.mp4',
    poster: '/posters/pyschology_1.webp',
    prompt: 'An illustrated explainer on why consumers make irrational buying decisions under stress.',
    duration: 7000,
    tags: ['Vector 2D', 'Kinetic Typography', 'B2B Flow']
  }
];

export default function Hero({ isSoundOn, onToggleSound, onOpenWaitlist }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isWidescreen, setIsWidescreen] = useState(true);
  const [progress, setProgress] = useState(0);
  const [typedText, setTypedText] = useState('');

  const videoRefs = useRef([]);
  const progressIntervalRef = useRef(null);

  const currentScene = SCENES[activeIndex];

  // Typing effect for the brief prompt
  useEffect(() => {
    let currentIdx = 0;
    const fullText = currentScene.prompt;
    setTypedText('');

    const typingInterval = setInterval(() => {
      if (currentIdx < fullText.length) {
        setTypedText(fullText.substring(0, currentIdx + 1));
        currentIdx++;
      } else {
        clearInterval(typingInterval);
      }
    }, 25);

    return () => clearInterval(typingInterval);
  }, [activeIndex]);

  // Video playback management
  useEffect(() => {
    videoRefs.current.forEach((v, idx) => {
      if (!v) return;
      if (idx === activeIndex) {
        v.currentTime = 0;
        if (isPlaying) {
          const playPromise = v.play();
          if (playPromise !== undefined) {
            playPromise.catch(() => {});
          }
        } else {
          v.pause();
        }
      } else {
        v.pause();
      }
    });
  }, [activeIndex, isPlaying]);

  // Sync mute state with global sound toggle
  useEffect(() => {
    videoRefs.current.forEach(v => {
      if (v) v.muted = !isSoundOn;
    });
  }, [isSoundOn]);

  // Progress timer for auto-advance
  useEffect(() => {
    if (!isPlaying) {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
      return;
    }

    const stepMs = 50;
    const duration = currentScene.duration;

    progressIntervalRef.current = setInterval(() => {
      setProgress(prev => {
        const next = prev + (stepMs / duration) * 100;
        if (next >= 100) {
          setActiveIndex(curr => (curr + 1) % SCENES.length);
          return 0;
        }
        return next;
      });
    }, stepMs);

    return () => {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, [activeIndex, isPlaying, currentScene.duration]);

  const handleTabClick = (idx) => {
    setActiveIndex(idx);
    setProgress(0);
  };

  return (
    <section id="top" className="relative min-h-screen pt-28 pb-16 flex flex-col justify-between overflow-hidden">
      {/* Labstenbo Floating Gradient Blobs in Hero */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] bg-gradient-to-tr from-dark-purple/60 via-light-purple/15 to-transparent rounded-full blur-[110px] animate-blob"></div>
      </div>

      <div className="container-custom relative z-10 flex flex-col items-center text-center mt-6 mb-8">
        {/* Labstenbo-style Shimmering Badge */}
        <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-dark-purple/60 border border-light-purple/30 backdrop-blur-md">
          <span className="live-dot"></span>
          <span className="font-mono text-[11px] tracking-widest uppercase text-light-purple font-medium">
            Next-Gen AI Marketing Video Officer
          </span>
          <span className="text-[10px] text-cream/40 px-1">|</span>
          <span className="font-mono text-[11px] tracking-wider text-cream/80">
            200+ Productions / Mo
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl tracking-tight uppercase max-w-5xl text-cream leading-[0.95] mb-6">
          AI marketing videos, <br className="hidden sm:block" />
          <span className="accent-serif text-light-purple lowercase">made from one brief.</span>
        </h1>

        <p className="text-base sm:text-lg text-cream/70 max-w-2xl font-light leading-relaxed mb-8">
          Strategy, script, storyboard, voiceover, cinematic generation, and QC: one AI officer that thinks like an agency and ships like a studio.
        </p>

        {/* Action CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            className="btn-primary"
            onClick={onOpenWaitlist}
          >
            <span>Join the waitlist</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="currentColor" viewBox="0 0 256 256">
              <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"></path>
            </svg>
          </button>
          
          <a
            href="#how-it-works"
            className="btn-secondary font-mono text-xs uppercase tracking-wider"
          >
            Explore Workflow
          </a>
        </div>
      </div>

      {/* Cinematic Showcase Player (Labstenbo frame + Axis AI controls) */}
      <div className="container-custom relative z-10 w-full my-auto">
        <div className={`relative mx-auto rounded-3xl overflow-hidden border border-light-purple/30 bg-[#0d041a] shadow-[0_25px_80px_rgba(40,6,68,0.7)] transition-all duration-700 ${
          isWidescreen ? 'max-w-5xl aspect-[16/9]' : 'max-w-md aspect-[9/16]'
        }`}>
          {/* Active Videos Stack */}
          {SCENES.map((scene, idx) => (
            <video
              key={idx}
              ref={el => (videoRefs.current[idx] = el)}
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
              style={{
                opacity: idx === activeIndex ? 1 : 0,
                pointerEvents: idx === activeIndex ? 'auto' : 'none',
              }}
              src={scene.video}
              poster={scene.poster}
              muted={!isSoundOn}
              playsInline
              loop
              preload={idx === 0 ? "auto" : "metadata"}
            />
          ))}

          {/* Cinematic Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#07010f]/90 via-transparent to-[#07010f]/40 pointer-events-none"></div>

          {/* Top Video HUD Info */}
          <div className="absolute top-5 left-5 right-5 flex items-center justify-between z-20 pointer-events-none">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#07010f]/80 backdrop-blur-md border border-light-purple/30 text-[10px] font-mono tracking-wider text-light-purple uppercase">
                {currentScene.num} // {currentScene.category}
              </span>
              <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-[#07010f]/60 backdrop-blur-md border border-white/10 text-[10px] font-mono text-cream/80">
                {currentScene.title}
              </span>
            </div>

            {/* Axis AI Aspect Ratio Toggle & Format Switcher */}
            <div className="pointer-events-auto flex items-center gap-2 bg-[#07010f]/80 backdrop-blur-md border border-light-purple/30 rounded-full p-1">
              <button
                type="button"
                onClick={() => setIsWidescreen(true)}
                className={`px-2.5 py-1 text-[10px] font-mono tracking-wider rounded-full transition-colors ${
                  isWidescreen ? 'bg-light-purple text-[#07010f] font-semibold' : 'text-cream/70 hover:text-cream'
                }`}
              >
                16:9 Master
              </button>
              <button
                type="button"
                onClick={() => setIsWidescreen(false)}
                className={`px-2.5 py-1 text-[10px] font-mono tracking-wider rounded-full transition-colors ${
                  !isWidescreen ? 'bg-light-purple text-[#07010f] font-semibold' : 'text-cream/70 hover:text-cream'
                }`}
              >
                9:16 Vertical
              </button>
            </div>
          </div>

          {/* Bottom Brief HUD with Animated Typing */}
          <div className="absolute bottom-6 left-6 right-6 z-20 pointer-events-none">
            <div className="max-w-xl bg-[#0d041a]/85 backdrop-blur-xl border border-light-purple/35 rounded-2xl p-4 sm:p-5 shadow-2xl">
              <div className="flex items-center justify-between mb-2">
                <span className="inline-flex items-center gap-1.5 text-light-purple text-xs font-mono tracking-widest uppercase">
                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" fill="currentColor" viewBox="0 0 256 256">
                    <path d="M208,144a15.78,15.78,0,0,1-10.42,14.94L146,178l-19,51.62a15.92,15.92,0,0,1-29.88,0L78,178l-51.62-19a15.92,15.92,0,0,1,0-29.88L78,110l19-51.62a15.92,15.92,0,0,1,29.88,0L146,110l51.62,19A15.78,15.78,0,0,1,208,144Z"></path>
                  </svg>
                  Client Creative Brief
                </span>
                <span className="flex items-center gap-1.5 text-[10px] font-mono text-mint">
                  <span className="w-1.5 h-1.5 rounded-full bg-mint animate-ping"></span>
                  AI Directing
                </span>
              </div>
              <p className="text-xs sm:text-sm text-cream font-mono leading-relaxed min-h-[38px]">
                "{typedText}"
                <span className="inline-block w-1.5 h-3.5 bg-light-purple ml-1 animate-pulse"></span>
              </p>

              <div className="mt-3 pt-3 border-t border-light-purple/15 flex flex-wrap gap-2">
                {currentScene.tags.map((t, idx) => (
                  <span key={idx} className="text-[10px] font-mono text-light-purple/80 bg-dark-purple/50 px-2 py-0.5 rounded-md border border-light-purple/20">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Scene Navigation Tabs & Playback Controls Bar */}
        <div className="max-w-5xl mx-auto mt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="w-10 h-10 rounded-full border border-light-purple/30 bg-[#0d041a] text-cream hover:text-light-purple hover:border-light-purple transition-all flex items-center justify-center shadow-lg"
              onClick={() => setIsPlaying(!isPlaying)}
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256">
                  <path d="M216,48V208a16,16,0,0,1-16,16H160a16,16,0,0,1-16-16V48a16,16,0,0,1,16-16h40A16,16,0,0,1,216,48ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Z"></path>
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256">
                  <path d="M240,128a15.74,15.74,0,0,1-7.6,13.51L88.32,229.65a16,16,0,0,1-16.2.3A15.86,15.86,0,0,1,64,216.13V39.87a15.86,15.86,0,0,1,8.12-13.82,16,16,0,0,1,16.2.3L232.4,114.49A15.74,15.74,0,0,1,240,128Z"></path>
                </svg>
              )}
            </button>

            <button
              type="button"
              className="w-10 h-10 rounded-full border border-light-purple/30 bg-[#0d041a] text-cream hover:text-light-purple hover:border-light-purple transition-all flex items-center justify-center shadow-lg"
              onClick={() => onToggleSound(!isSoundOn)}
              aria-label={isSoundOn ? "Mute" : "Unmute"}
            >
              {isSoundOn ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256">
                  <path d="M160,32V224a8,8,0,0,1-12.91,6.31L77.25,176H32a16,16,0,0,1-16-16V96A16,16,0,0,1,32,80H77.25l69.84-54.31A8,8,0,0,1,160,32Zm-16,24.36L88,96.09V159.91l56,39.73ZM248,128a79.9,79.9,0,0,1-20.37,53.34,8,8,0,0,1-11.92-10.67,64,64,0,0,0,0-85.33,8,8,0,1,1,11.92-10.67A79.83,79.83,0,0,1,248,128Z"></path>
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256">
                  <path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L73.55,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H77.25l69.84,54.31A8,8,0,0,0,160,224V175.09l42.08,46.29a8,8,0,1,0,11.84-10.76ZM32,96H72v64H32ZM144,207.64,88,164.09V95.89l56,61.6Z"></path>
                </svg>
              )}
            </button>
          </div>

          {/* 5 Scene Selector Tabs with Fill Progress */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 w-full md:w-auto">
            {SCENES.map((scene, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleTabClick(idx)}
                  className={`text-left p-2.5 rounded-xl border transition-all ${
                    isSelected
                      ? 'bg-dark-purple/70 border-light-purple/60 shadow-[0_0_15px_rgba(186,132,201,0.25)]'
                      : 'bg-[#0d041a]/50 border-white/5 hover:border-light-purple/20'
                  }`}
                >
                  <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden mb-2">
                    <div
                      className="bg-light-purple h-full transition-all"
                      style={{
                        width: isSelected ? `${progress}%` : idx < activeIndex ? '100%' : '0%',
                        transition: isSelected ? 'none' : 'width 0.3s ease'
                      }}
                    ></div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-mono text-light-purple font-medium">{scene.num}</span>
                    <span className="text-xs font-mono uppercase tracking-wider text-cream/90 truncate">{scene.category}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
