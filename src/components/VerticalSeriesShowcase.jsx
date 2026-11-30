import { useState, useRef } from 'react';

const VERTICAL_SERIES = [
  {
    id: '01',
    title: 'Delulu Dreams',
    brand: 'Gen-Z Cosmetic Brand',
    views: '3.4M Views',
    retention: '92% Retention',
    format: '9:16 Vertical Reel',
    video: 'https://sceneh.ai/videos/delulu_2.mp4',
    poster: '/posters/delulu_2.webp',
    tag: 'E-Commerce Ad'
  },
  {
    id: '02',
    title: 'The Mascot Strike',
    brand: 'D2C Snack Launch',
    views: '1.8M Views',
    retention: '88% Retention',
    format: '9:16 Comedy Hook',
    video: 'https://sceneh.ai/videos/puppet.mp4',
    poster: '/posters/puppet.webp',
    tag: 'Humor Campaign'
  },
  {
    id: '03',
    title: 'Summer Blackout',
    brand: 'Power Inverter Brand',
    views: '5.2M Views',
    retention: '94% Retention',
    format: '9:16 Viral Short',
    video: 'https://sceneh.ai/videos/inverter.mp4',
    poster: '/posters/inverter.webp',
    tag: 'B2C Growth'
  },
  {
    id: '04',
    title: 'Ghost In The Machine',
    brand: 'Tech Brand Teaser',
    views: '890K Views',
    retention: '85% Retention',
    format: '9:16 Micro Drama',
    video: 'https://sceneh.ai/videos/ghost_film.mp4',
    poster: '/posters/ghost_film.webp',
    tag: 'Cinematic Teaser'
  }
];

export default function VerticalSeriesShowcase({ isSoundOn, onSelectVideo }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const videoRefs = useRef([]);

  const handleMouseEnter = (idx) => {
    setHoveredIdx(idx);
    const video = videoRefs.current[idx];
    if (video) {
      video.currentTime = 0;
      video.play().catch(() => {});
    }
  };

  const handleMouseLeave = (idx) => {
    setHoveredIdx(null);
    const video = videoRefs.current[idx];
    if (video) {
      video.pause();
    }
  };

  return (
    <section id="verticals" className="py-28 relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="ambient-blob-3"></div>

      <div className="container-custom">
        {/* Section Header with Axis AI styling */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-light-purple/15">
          <div>
            <p className="eyebrow">
              <span className="w-2 h-2 rounded-full bg-light-purple"></span>
              Axis Vertical Engine
            </p>
            <h2 className="section-title">
              Vertical AI series. <br />
              <span className="accent-serif">Built for mobile feeds.</span>
            </h2>
          </div>
          <div className="mt-4 md:mt-0 text-right">
            <span className="font-mono text-xs uppercase tracking-widest text-light-purple block mb-1">
              9:16 Native Aspect
            </span>
            <span className="text-xs text-cream/60 font-light">
              Reels, Shorts, TikTok & Paid In-Feed Video
            </span>
          </div>
        </div>

        {/* 4 Vertical Smartphone Frames */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {VERTICAL_SERIES.map((item, idx) => (
            <div
              key={item.id}
              className="flex flex-col group cursor-pointer"
              onMouseEnter={() => handleMouseEnter(idx)}
              onMouseLeave={() => handleMouseLeave(idx)}
              onClick={() => onSelectVideo(item)}
            >
              {/* 9:16 Smartphone Frame */}
              <div className="phone-frame mb-4 relative">
                {/* Notch / Dynamic Island */}
                <div className="absolute top-3 left-1/2 -translate-x-1/2 w-20 h-4 bg-black/90 rounded-full z-30 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-white/20"></div>
                </div>

                {/* Poster / Video */}
                <img
                  src={item.poster}
                  alt={item.title}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                    hoveredIdx === idx ? 'opacity-0' : 'opacity-100'
                  }`}
                />

                <video
                  ref={el => (videoRefs.current[idx] = el)}
                  src={item.video}
                  muted={!isSoundOn}
                  playsInline
                  loop
                  preload="metadata"
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                    hoveredIdx === idx ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                {/* Overlay Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30 pointer-events-none"></div>

                {/* Tag Pill */}
                <div className="absolute top-10 left-4 z-20">
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-mono tracking-wider uppercase bg-[#07010f]/80 backdrop-blur-md border border-light-purple/30 text-light-purple">
                    {item.tag}
                  </span>
                </div>

                {/* Play Button Indicator on Hover */}
                <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
                  <div className={`w-12 h-12 rounded-full bg-light-purple/20 backdrop-blur-md border border-light-purple flex items-center justify-center text-cream transition-all duration-300 ${
                    hoveredIdx === idx ? 'scale-110 opacity-100' : 'scale-90 opacity-0'
                  }`}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 256 256">
                      <path d="M240,128a15.74,15.74,0,0,1-7.6,13.51L88.32,229.65a16,16,0,0,1-16.2.3A15.86,15.86,0,0,1,64,216.13V39.87a15.86,15.86,0,0,1,8.12-13.82,16,16,0,0,1,16.2.3L232.4,114.49A15.74,15.74,0,0,1,240,128Z"></path>
                    </svg>
                  </div>
                </div>

                {/* Bottom Metadata inside phone */}
                <div className="absolute bottom-4 left-4 right-4 z-20">
                  <div className="flex items-center justify-between text-[11px] font-mono text-mint mb-1">
                    <span>{item.views}</span>
                    <span className="text-light-purple">{item.retention}</span>
                  </div>
                  <h4 className="font-display text-lg uppercase text-cream tracking-wide truncate">
                    {item.title}
                  </h4>
                  <p className="text-[11px] font-sans text-cream/70 truncate">
                    {item.brand}
                  </p>
                </div>
              </div>

              {/* Outside Card Title */}
              <div className="flex items-center justify-between text-xs font-mono text-cream/60 px-1">
                <span className="text-light-purple font-medium">#{item.id}</span>
                <span className="group-hover:text-light-purple group-hover:translate-x-1 transition-all">
                  Watch Master Cut →
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
