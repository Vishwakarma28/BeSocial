import { useState } from 'react';

const FORMAT_PRESETS = {
  'Product story': {
    audience: 'Slow-morning coffee lovers, 25–40',
    hook: 'Steam rising, before the first sip',
    format: '9:16 · 20s · Reels + Shorts',
    tone: 'Unhurried, warm, tactile'
  },
  'Brand film': {
    audience: 'Design-conscious urban builders, 28–50',
    hook: 'Hands crafting stone at sunrise',
    format: '16:9 · 60s · YouTube & Web',
    tone: 'Documentary, bold, grounded'
  },
  'Founder story': {
    audience: 'Angel investors & early adopters',
    hook: 'Why I tore down my first business',
    format: '4:5 · 45s · LinkedIn & Feed',
    tone: 'Intimate, transparent, inspiring'
  },
  'Social cut': {
    audience: 'Gen-Z quick-scroll shoppers, 18–30',
    hook: 'Stop brewing bitter coffee wrong',
    format: '9:16 · 15s · TikTok & Reels',
    tone: 'Fast, irreverent, high-contrast'
  }
};

const SHOTS = [
  { id: '01', type: 'WS', title: 'Bedroom', poster: '/posters/delulu_1.webp', dialogue: 'Morning quiet before the world wakes up.' },
  { id: '02', type: 'MS', title: 'Booth', poster: '/posters/ghost_film.webp', dialogue: '“Not now — the line’s finally connecting.”' },
  { id: '03', type: 'CU', title: 'Pour', poster: '/posters/street_seller.webp', dialogue: 'Dark brew settling into warmed ceramic.' },
  { id: '04', type: 'Insert', title: 'Pack', poster: '/posters/goat_shot.webp', dialogue: 'Roast date stamped 48 hours ago.' }
];

export default function HowItWorks() {
  const [selectedFormat, setSelectedFormat] = useState('Product story');
  const [activeShot, setActiveShot] = useState(1);
  const [dialogueRewrites] = useState([
    '“Not now — the line’s finally connecting.”',
    '“Give it a second. This cup changes everything.”',
    '“Listen to that silence. Don’t rush it.”'
  ]);
  const [currentRewriteIndex, setCurrentRewriteIndex] = useState(0);

  const handleRewrite = () => {
    setCurrentRewriteIndex(prev => (prev + 1) % dialogueRewrites.length);
  };

  return (
    <section id="how-it-works" className="py-28 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-dark-purple/50 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container-custom">
        {/* Section Header */}
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <p className="eyebrow justify-center">
            <span className="w-2 h-2 rounded-full bg-light-purple"></span>
            How It Works
          </p>
          <h2 className="section-title">
            From brief to final cut, <br />
            <span className="accent-serif">in three moves.</span>
          </h2>
          <p className="mt-4 text-cream/70 font-light text-base sm:text-lg">
            No endless clip prompting, no broken timelines. Drop your brief, refine the plan, and direct the finished cut by chat.
          </p>
        </div>

        {/* 3 Stepped Moves */}
        <div className="space-y-24">
          {/* STEP 01: Drop your brief */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <span className="font-display text-6xl text-light-purple/30 block mb-2">01</span>
              <h3 className="font-display text-3xl sm:text-4xl uppercase text-cream tracking-wide mb-4">
                Drop your <span className="accent-serif">brief</span>
              </h3>
              <p className="text-cream/70 leading-relaxed font-light mb-6">
                A thought, a link, or a full campaign doc. sceneh.ai researches your brand, target audience, and category to derive the optimal angle, hook, format, and platform specs.
              </p>
              
              <div className="flex items-center gap-3 text-xs font-mono text-light-purple">
                <span className="w-1.5 h-1.5 rounded-full bg-mint animate-pulse"></span>
                <span>Automatic Category & Audience Audit</span>
              </div>
            </div>

            {/* Interactive Step 1 Mockup */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="glass-card p-6 sm:p-8 spotlight-box border-light-purple/25 shadow-[0_20px_50px_rgba(40,6,68,0.5)]">
                <div className="flex items-center justify-between pb-4 border-b border-light-purple/15 text-xs font-mono text-cream/70 mb-5">
                  <span className="flex items-center gap-2">
                    <span className="live-dot"></span> Analyzing brief
                  </span>
                  <span className="text-light-purple">brief.txt → strategy</span>
                </div>

                <div className="mb-5">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-cream/50 mb-1">What are we making?</p>
                  <p className="text-base sm:text-lg text-cream font-sans font-medium">
                    A launch film for a small-batch coffee. Make the morning feel <em className="accent-serif text-light-purple">unhurried.</em>
                  </p>
                </div>

                {/* Formats Selector (Interactive) */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
                  {Object.keys(FORMAT_PRESETS).map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => setSelectedFormat(fmt)}
                      className={`p-2.5 rounded-xl text-left border text-xs font-mono tracking-wider uppercase transition-all ${
                        selectedFormat === fmt
                          ? 'bg-light-purple/20 border-light-purple text-cream shadow-[0_0_15px_rgba(186,132,201,0.3)]'
                          : 'bg-[#0d041a]/60 border-white/5 text-cream/60 hover:border-light-purple/30'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{fmt}</span>
                        {selectedFormat === fmt && (
                          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" viewBox="0 0 256 256">
                            <path d="M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z"></path>
                          </svg>
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                {/* Strategy Breakdown Card */}
                <div className="p-4 rounded-xl bg-dark-purple/40 border border-light-purple/20">
                  <p className="text-xs font-mono text-light-purple tracking-wider uppercase flex items-center gap-1.5 mb-3">
                    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" fill="currentColor" viewBox="0 0 256 256">
                      <path d="M232.49,215.51,185,168a92.12,92.12,0,1,0-17,17l47.53,47.54a12,12,0,0,0,17-17ZM44,112a68,68,0,1,1,68,68A68.07,68.07,0,0,1,44,112Z"></path>
                    </svg>
                    Synthesized Strategy Output
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                    <div>
                      <span className="text-cream/50 block">Audience:</span>
                      <span className="text-cream font-medium">{FORMAT_PRESETS[selectedFormat].audience}</span>
                    </div>
                    <div>
                      <span className="text-cream/50 block">Hook:</span>
                      <span className="text-cream font-medium">{FORMAT_PRESETS[selectedFormat].hook}</span>
                    </div>
                    <div>
                      <span className="text-cream/50 block">Format:</span>
                      <span className="text-cream font-medium">{FORMAT_PRESETS[selectedFormat].format}</span>
                    </div>
                    <div>
                      <span className="text-cream/50 block">Tone:</span>
                      <span className="text-cream font-medium">{FORMAT_PRESETS[selectedFormat].tone}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* STEP 02: Review the storyboard */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Interactive Step 2 Mockup */}
            <div className="lg:col-span-7">
              <div className="glass-card p-6 sm:p-8 spotlight-box border-light-purple/25 shadow-[0_20px_50px_rgba(40,6,68,0.5)]">
                <div className="flex items-center justify-between pb-4 border-b border-light-purple/15 text-xs font-mono text-cream/70 mb-5">
                  <span>Scene Editor // Storyboard</span>
                  <span className="text-light-purple">4 shots · 0:18 runtime</span>
                </div>

                {/* 4 Shot Thumbnails */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                  {SHOTS.map((shot, idx) => (
                    <div
                      key={shot.id}
                      onClick={() => setActiveShot(idx)}
                      className={`cursor-pointer rounded-xl overflow-hidden border transition-all ${
                        activeShot === idx
                          ? 'border-light-purple ring-2 ring-light-purple/40 scale-[1.02] shadow-[0_0_20px_rgba(186,132,201,0.4)]'
                          : 'border-white/10 opacity-70 hover:opacity-100 hover:border-light-purple/40'
                      }`}
                    >
                      <div className="aspect-[4/3] relative">
                        <img src={shot.poster} alt={shot.title} className="w-full h-full object-cover" />
                        <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/70 backdrop-blur-sm text-[9px] font-mono text-cream">
                          {shot.id}
                        </span>
                      </div>
                      <div className="p-2 bg-[#0d041a] text-[11px] font-mono flex justify-between items-center">
                        <span className="text-cream font-medium">{shot.type} · {shot.title}</span>
                        {activeShot === idx && <span className="w-1.5 h-1.5 rounded-full bg-light-purple"></span>}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Shot Dialogue with Rewrite Action */}
                <div className="p-4 rounded-xl bg-dark-purple/35 border border-light-purple/20 mb-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-cream/60">
                      Shot {SHOTS[activeShot].id} · Planned Dialogue
                    </span>
                    <button
                      type="button"
                      onClick={handleRewrite}
                      className="text-xs font-mono text-light-purple hover:text-white flex items-center gap-1.5 transition-colors"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" viewBox="0 0 256 256">
                        <path d="M224,128a96,96,0,0,1-144.07,83.11l-34.42,11.47a16,16,0,0,1-20.2-20.2l11.47-34.42A96,96,0,1,1,224,128Z"></path>
                      </svg>
                      Rewrite Line
                    </button>
                  </div>
                  <p className="text-sm font-sans text-cream italic">
                    {dialogueRewrites[currentRewriteIndex]}
                  </p>
                </div>

                {/* Timeline Bar Breakdown */}
                <div className="flex gap-1 h-2 rounded-full overflow-hidden bg-white/5">
                  <div className={`h-full transition-all ${activeShot === 0 ? 'bg-light-purple' : 'bg-light-purple/30'}`} style={{ width: '22%' }}></div>
                  <div className={`h-full transition-all ${activeShot === 1 ? 'bg-light-purple' : 'bg-light-purple/30'}`} style={{ width: '30%' }}></div>
                  <div className={`h-full transition-all ${activeShot === 2 ? 'bg-light-purple' : 'bg-light-purple/30'}`} style={{ width: '26%' }}></div>
                  <div className={`h-full transition-all ${activeShot === 3 ? 'bg-light-purple' : 'bg-light-purple/30'}`} style={{ width: '22%' }}></div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <span className="font-display text-6xl text-light-purple/30 block mb-2">02</span>
              <h3 className="font-display text-3xl sm:text-4xl uppercase text-cream tracking-wide mb-4">
                Review the <span className="accent-serif">storyboard</span>
              </h3>
              <p className="text-cream/70 leading-relaxed font-light mb-6">
                Every scene is meticulously pre-visualized: shot type, camera angles, timing, dialogue, and call-to-action. Rewrite lines, swap visuals, or adjust pacing before anything renders.
              </p>
              
              <div className="flex items-center gap-3 text-xs font-mono text-light-purple">
                <span className="w-1.5 h-1.5 rounded-full bg-mint animate-pulse"></span>
                <span>Zero Wasted Render Credits</span>
              </div>
            </div>
          </div>

          {/* STEP 03: Voice, render, done */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <span className="font-display text-6xl text-light-purple/30 block mb-2">03</span>
              <h3 className="font-display text-3xl sm:text-4xl uppercase text-cream tracking-wide mb-4">
                Voice, render, <span className="accent-serif">done</span>
              </h3>
              <p className="text-cream/70 leading-relaxed font-light mb-6">
                Native voiceover in over 40 languages and regional dialects, cinematic background soundtrack, and multi-point continuity quality checks assembled into an agency-grade master video.
              </p>
              
              <div className="flex items-center gap-3 text-xs font-mono text-light-purple">
                <span className="w-1.5 h-1.5 rounded-full bg-mint animate-pulse"></span>
                <span>Continuity & Sound In Perfect Sync</span>
              </div>
            </div>

            {/* Interactive Step 3 Mockup */}
            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="glass-card p-6 sm:p-8 spotlight-box border-light-purple/25 shadow-[0_20px_50px_rgba(40,6,68,0.5)]">
                <div className="flex items-center justify-between pb-4 border-b border-light-purple/15 text-xs font-mono text-cream/70 mb-5">
                  <span>Final Review & Audio Sync</span>
                  <span className="text-mint font-medium">00:38 / 00:42</span>
                </div>

                <div className="relative aspect-video rounded-xl overflow-hidden mb-5 border border-light-purple/20">
                  <img src="/posters/khudse.webp" alt="Final review" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-4">
                    <span className="text-xs font-mono text-cream bg-dark-purple/80 backdrop-blur-md px-3 py-1 rounded-full border border-light-purple/30">
                      Your story, rendered in sequence
                    </span>
                  </div>
                </div>

                {/* Track Visualizers (Axis AI Inspired) */}
                <div className="space-y-2.5 mb-6">
                  <div className="flex items-center gap-3 text-xs font-mono">
                    <span className="w-20 text-cream/60">Video Track</span>
                    <div className="flex-1 h-3 rounded bg-white/5 overflow-hidden">
                      <div className="h-full bg-light-purple/80 w-full"></div>
                    </div>
                    <span className="text-[10px] text-cream/50">4K Master</span>
                  </div>

                  <div className="flex items-center gap-3 text-xs font-mono">
                    <span className="w-20 text-cream/60">Voice · HI</span>
                    <div className="flex-1 h-3 rounded bg-white/5 overflow-hidden flex items-center px-1">
                      <div className="h-full bg-mint/80 w-[86%] rounded flex items-center gap-0.5 px-1">
                        <span className="w-1 h-1.5 bg-[#07010f] rounded-full"></span>
                        <span className="w-1 h-2 bg-[#07010f] rounded-full"></span>
                        <span className="w-1 h-1 bg-[#07010f] rounded-full"></span>
                      </div>
                    </div>
                    <span className="text-[10px] text-mint">Aisha · Warm</span>
                  </div>

                  <div className="flex items-center gap-3 text-xs font-mono">
                    <span className="w-20 text-cream/60">Soundtrack</span>
                    <div className="flex-1 h-3 rounded bg-white/5 overflow-hidden">
                      <div className="h-full bg-light-purple/60 w-[94%]"></div>
                    </div>
                    <span className="text-[10px] text-cream/50">Ambient Tape</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-light-purple/15 flex items-center justify-between text-xs font-mono">
                  <span className="text-cream/70 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256">
                      <path d="M56,96v64a8,8,0,0,1-16,0V96a8,8,0,0,1,16,0ZM88,24a8,8,0,0,0-8,8V224a8,8,0,0,0,16,0V32A8,8,0,0,0,88,24Zm40,32a8,8,0,0,0-8,8V192a8,8,0,0,0,16,0V64A8,8,0,0,0,128,56Zm40,32a8,8,0,0,0-8,8v64a8,8,0,0,0,16,0V96A8,8,0,0,0,168,88Zm40-16a8,8,0,0,0-8,8v96a8,8,0,0,0,16,0V80A8,8,0,0,0,208,72Z"></path>
                    </svg>
                    Voice, music & scenes in sync
                  </span>
                  <span className="px-3 py-1 rounded-full bg-mint/15 text-mint border border-mint/30 flex items-center gap-1.5 font-semibold">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" viewBox="0 0 256 256">
                      <path d="M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z"></path>
                    </svg>
                    Rendered Ready
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
