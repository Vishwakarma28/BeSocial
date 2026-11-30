import { useState, useRef } from 'react';

const SHOWCASE_ITEMS = [
  // Col 1
  {
    id: 1,
    title: 'Goat Grenade',
    category: 'Product launch',
    video: '/videos/goat_shot.mp4',
    poster: '/posters/goat_shot.webp',
    duration: '0:20',
    description: 'High-energy launch film for an extreme energy beverage brand.'
  },
  {
    id: 2,
    title: 'Khudse',
    category: 'Brand story',
    video: 'https://sceneh.ai/videos/khudse.mp4',
    poster: '/posters/khudse.webp',
    duration: '0:35',
    description: 'A documentary brand tribute to craftsmanship and self-made creators.'
  },
  {
    id: 3,
    title: 'Street Seller',
    category: 'Small business ad',
    video: 'https://sceneh.ai/videos/street_seller.mp4',
    poster: '/posters/street_seller.webp',
    duration: '0:18',
    description: 'Hyper-local storytelling celebrating neighborhood market culture.'
  },
  {
    id: 4,
    title: 'Psychology II',
    category: 'Explainer · Animated illustration',
    video: 'https://sceneh.ai/videos/pyschology_2.mp4',
    poster: '/posters/pyschology_2.webp',
    duration: '0:30',
    description: 'Visual breakdown of cognitive friction in conversion funnels.'
  },
  {
    id: 5,
    title: 'The Duel',
    category: 'Animation',
    video: 'https://sceneh.ai/videos/animated.mp4',
    poster: '/posters/animated.webp',
    duration: '0:15',
    description: 'Experimental stylized vector action sequence with sound design.'
  },
  {
    id: 6,
    title: 'Psychology I',
    category: 'Explainer · Animated illustration',
    video: 'https://sceneh.ai/videos/pyschology_1.mp4',
    poster: '/posters/pyschology_1.webp',
    duration: '0:28',
    description: 'The science behind first-impression brand memory retention.'
  },

  // Col 2
  {
    id: 7,
    title: 'Delulu',
    category: 'Brand film',
    video: 'https://sceneh.ai/videos/delulu_2.mp4',
    poster: '/posters/delulu_2.webp',
    duration: '0:22',
    description: 'Bold, eccentric beauty ad with viral pop aesthetics.'
  },
  {
    id: 8,
    title: 'Puppet',
    category: 'Character spot',
    video: 'https://sceneh.ai/videos/puppet.mp4',
    poster: '/posters/puppet.webp',
    duration: '0:19',
    description: 'Puppet animation bringing brand mascot humor to short-form reels.'
  },
  {
    id: 9,
    title: 'Delulu, in motion',
    category: 'Campaign',
    video: 'https://sceneh.ai/videos/delulu_1.mp4',
    poster: '/posters/delulu_1.webp',
    duration: '0:25',
    description: 'Multi-platform cutdown campaign for social feeds.'
  },
  {
    id: 10,
    title: 'Ghost Film',
    category: 'Short film',
    video: 'https://sceneh.ai/videos/ghost_film.mp4',
    poster: '/posters/ghost_film.webp',
    duration: '0:42',
    description: 'Moody, poetic cinematic exploration of abandoned spaces.'
  },
  {
    id: 11,
    title: 'Bed to Bath',
    category: 'Product film',
    video: 'https://sceneh.ai/videos/bed2bath.mp4',
    poster: '/posters/bed2bath.webp',
    duration: '0:20',
    description: 'Luxury linen and homeware morning routine showcase.'
  },
  {
    id: 12,
    title: 'Mixed Cuts',
    category: 'Entertainment',
    video: 'https://sceneh.ai/videos/mix.mp4',
    poster: '/posters/mix.webp',
    duration: '0:18',
    description: 'Rapid-fire visual mashup testing algorithmic attention hooks.'
  },

  // Col 3
  {
    id: 13,
    title: 'Gelithium 2500',
    category: 'Product showcase',
    video: 'https://sceneh.ai/videos/inverter_closeup.mp4',
    poster: '/posters/inverter_closeup.webp',
    duration: '0:24',
    description: 'Industrial design macro tour highlighting battery architecture.'
  },
  {
    id: 14,
    title: 'Spark',
    category: 'Brand film',
    video: 'https://sceneh.ai/videos/spark.mp4',
    poster: '/posters/spark.webp',
    duration: '0:21',
    description: 'Dynamic power tech commercial with electric visual effects.'
  },
  {
    id: 15,
    title: 'No Electricity',
    category: 'Campaign',
    video: 'https://sceneh.ai/videos/no_electricity.mp4',
    poster: '/posters/no_electricity.webp',
    duration: '0:32',
    description: 'Relatable summer comedy campaign capturing urban household life.'
  },
  {
    id: 16,
    title: 'Inverter Master',
    category: 'Product campaign',
    video: 'https://sceneh.ai/videos/inverter.mp4',
    poster: '/posters/inverter.webp',
    duration: '0:26',
    description: 'High-contrast commercial showing seamless backup power.'
  },
  {
    id: 17,
    title: 'Smart Charge',
    category: 'Product showcase',
    video: 'https://sceneh.ai/videos/inverter_closeup_2.mp4',
    poster: '/posters/inverter_closeup_2.webp',
    duration: '0:19',
    description: 'Exploded view illustrating intelligent charging circuitry.'
  },
  {
    id: 18,
    title: 'Faster Charge',
    category: 'Product showcase',
    video: 'https://sceneh.ai/videos/inverter_closeup_3.mp4',
    poster: '/posters/inverter_closeup_3.webp',
    duration: '0:20',
    description: 'Speed comparison demonstration for quick-turnaround hardware.'
  }
];

export default function Showcase({ isSoundOn, onSelectVideo }) {
  const [layoutMode, setLayoutMode] = useState('grid');
  const [hoveredVideo, setHoveredVideo] = useState(null);
  const cardVideoRefs = useRef({});

  const handleCardMouseEnter = (id) => {
    setHoveredVideo(id);
    const v = cardVideoRefs.current[id];
    if (v) {
      v.currentTime = 0;
      v.play().catch(() => {});
    }
  };

  const handleCardMouseLeave = (id) => {
    setHoveredVideo(null);
    const v = cardVideoRefs.current[id];
    if (v) {
      v.pause();
    }
  };

  return (
    <section id="showcase" className="py-28 relative overflow-hidden bg-[#07010f]">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-dark-purple/30 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="container-custom">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-6 border-b border-light-purple/15">
          <div>
            <p className="eyebrow">
              <span className="w-2 h-2 rounded-full bg-light-purple"></span>
              Showcase
            </p>
            <h2 className="section-title">
              A few things <br />
              <span className="accent-serif">we made.</span>
            </h2>
          </div>

          <div className="mt-6 md:mt-0 flex flex-col sm:flex-row sm:items-center gap-6">
            <p className="text-xs sm:text-sm text-cream/70 max-w-sm font-light">
              Product launches, brand stories, explainers and campaigns, each one starting from a single brief. Hover to preview, click to watch with sound.
            </p>

            {/* Layout Toggle Buttons */}
            <div className="flex items-center gap-1 p-1 rounded-full bg-[#0d041a] border border-light-purple/20 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setLayoutMode('grid')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono tracking-wider transition-colors ${
                  layoutMode === 'grid'
                    ? 'bg-light-purple text-black font-semibold'
                    : 'text-cream/60 hover:text-cream'
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" fill="currentColor" viewBox="0 0 256 256">
                  <path d="M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Zm80-16H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm-96,96H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm96,0H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Z"></path>
                </svg>
                Grid
              </button>

              <button
                type="button"
                onClick={() => setLayoutMode('carousel')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono tracking-wider transition-colors ${
                  layoutMode === 'carousel'
                    ? 'bg-light-purple text-black font-semibold'
                    : 'text-cream/60 hover:text-cream'
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" fill="currentColor" viewBox="0 0 256 256">
                  <path d="M208,136H48a16,16,0,0,0-16,16v40a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V152A16,16,0,0,0,208,136Zm0,56H48V152H208v40Zm0-144H48A16,16,0,0,0,32,64v40a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V64A16,16,0,0,0,208,48Zm0,56H48V64H208v40Z"></path>
                </svg>
                Carousel
              </button>
            </div>
          </div>
        </div>

        {/* Video Cards Grid or Carousel */}
        {layoutMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SHOWCASE_ITEMS.map((item) => (
              <div
                key={item.id}
                className="group relative rounded-2xl overflow-hidden border border-light-purple/20 bg-[#0d041a] cursor-pointer transition-all duration-300 hover:border-light-purple/60 hover:-translate-y-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
                onMouseEnter={() => handleCardMouseEnter(item.id)}
                onMouseLeave={() => handleCardMouseLeave(item.id)}
                onClick={() => onSelectVideo(item)}
              >
                <div className="aspect-video relative overflow-hidden bg-black">
                  <img
                    src={item.poster}
                    alt={item.title}
                    className={`w-full h-full object-cover transition-opacity duration-300 ${
                      hoveredVideo === item.id ? 'opacity-0' : 'opacity-100'
                    }`}
                  />
                  <video
                    ref={el => (cardVideoRefs.current[item.id] = el)}
                    src={item.video}
                    muted={!isSoundOn}
                    playsInline
                    loop
                    preload="none"
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                      hoveredVideo === item.id ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none"></div>

                  {/* Play Button Icon */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-12 h-12 rounded-full bg-light-purple/20 backdrop-blur-md border border-light-purple flex items-center justify-center text-cream transition-transform duration-300 group-hover:scale-110 shadow-lg">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256">
                        <path d="M240,128a15.74,15.74,0,0,1-7.6,13.51L88.32,229.65a16,16,0,0,1-16.2.3A15.86,15.86,0,0,1,64,216.13V39.87a15.86,15.86,0,0,1,8.12-13.82,16,16,0,0,1,16.2.3L232.4,114.49A15.74,15.74,0,0,1,240,128Z"></path>
                      </svg>
                    </div>
                  </div>

                  {/* Category Pill */}
                  <div className="absolute top-3 left-3 z-10">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono tracking-wider uppercase bg-[#07010f]/80 backdrop-blur-md border border-light-purple/30 text-light-purple">
                      {item.category}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3 z-10">
                    <span className="text-[10px] font-mono text-cream/70 bg-black/60 px-2 py-0.5 rounded backdrop-blur-sm">
                      {item.duration}
                    </span>
                  </div>
                </div>

                <div className="p-5 flex items-center justify-between">
                  <div>
                    <h3 className="font-display text-xl uppercase tracking-wide text-cream group-hover:text-light-purple transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-cream/60 font-light truncate max-w-[220px]">
                      {item.description}
                    </p>
                  </div>
                  <span className="w-8 h-8 rounded-full border border-light-purple/20 flex items-center justify-center text-light-purple group-hover:border-light-purple group-hover:bg-light-purple group-hover:text-black transition-all">
                    →
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Carousel View */
          <div className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-none">
            {SHOWCASE_ITEMS.map((item) => (
              <div
                key={item.id}
                className="min-w-[320px] sm:min-w-[380px] snap-center group rounded-2xl overflow-hidden border border-light-purple/20 bg-[#0d041a] cursor-pointer transition-all duration-300 hover:border-light-purple/60 hover:-translate-y-1.5 shadow-xl"
                onMouseEnter={() => handleCardMouseEnter(item.id)}
                onMouseLeave={() => handleCardMouseLeave(item.id)}
                onClick={() => onSelectVideo(item)}
              >
                <div className="aspect-video relative overflow-hidden bg-black">
                  <img
                    src={item.poster}
                    alt={item.title}
                    className={`w-full h-full object-cover transition-opacity duration-300 ${
                      hoveredVideo === item.id ? 'opacity-0' : 'opacity-100'
                    }`}
                  />
                  <video
                    ref={el => (cardVideoRefs.current[item.id] = el)}
                    src={item.video}
                    muted={!isSoundOn}
                    playsInline
                    loop
                    preload="none"
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                      hoveredVideo === item.id ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent"></div>
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono tracking-wider uppercase bg-[#07010f]/80 backdrop-blur-md border border-light-purple/30 text-light-purple">
                      {item.category}
                    </span>
                  </div>
                </div>
                <div className="p-5 flex items-center justify-between">
                  <div>
                    <h3 className="font-display text-xl uppercase tracking-wide text-cream group-hover:text-light-purple transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-cream/60 font-light truncate max-w-[220px]">
                      {item.description}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-light-purple font-semibold">
                    Watch →
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
