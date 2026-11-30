import { useState } from 'react';

const LANGUAGES = [
  "Hello", "नमस्ते", "Hola", "Bonjour", "こんにちは",
  "مرحبا", "Olá", "Ciao", "வணக்கம்", "안녕하세요",
  "Hello", "नमस्ते", "Hola", "Bonjour", "こんにちは",
  "مرحبا", "Olá", "Ciao", "வணக்கம்", "안녕하세요"
];

const RATIOS = [
  { label: '9:16', desc: 'Reels & Shorts', aspect: 'aspect-[9/16]' },
  { label: '4:5', desc: 'Feed & Social', aspect: 'aspect-[4/5]' },
  { label: '1:1', desc: 'Square Ad', aspect: 'aspect-square' },
  { label: '16:9', desc: 'YouTube & Web', aspect: 'aspect-video' }
];

export default function Features() {
  const [selectedRatio, setSelectedRatio] = useState('9:16');
  const [activeChip, setActiveChip] = useState('Brand voice');

  const chips = ['Brand voice', 'Audience', 'Competitors', 'Platform trends', 'Hook'];

  return (
    <section id="features" className="py-28 relative overflow-hidden bg-[#0a0214]/40">
      {/* Ambient background blur */}
      <div className="ambient-blob-2"></div>

      <div className="container-custom">
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <p className="eyebrow justify-center">
            <span className="w-2 h-2 rounded-full bg-light-purple"></span>
            Features
          </p>
          <h2 className="section-title">
            Everything a video team does. <br />
            <span className="accent-serif">In one brief.</span>
          </h2>
          <p className="mt-4 text-cream/70 font-light text-base sm:text-lg">
            Strategy, script, storyboard, voiceover, edit and QC: one AI officer that thinks like an agency and ships like a studio.
          </p>
        </div>

        {/* Bento Grid with 6 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1: Brand-true research (Wide) */}
          <div className="glass-card p-8 lg:col-span-2 spotlight-box flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-dark-purple/80 border border-light-purple/30 flex items-center justify-center text-light-purple mb-6 shadow-[0_0_20px_rgba(186,132,201,0.25)]">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 256 256">
                  <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216ZM172.42,72.84l-64,32a8.05,8.05,0,0,0-3.58,3.58l-32,64A8,8,0,0,0,80,184a8.1,8.1,0,0,0,3.58-.84l64-32a8.05,8.05,0,0,0,3.58-3.58l32-64a8,8,0,0,0-10.74-10.74ZM138,138,97.89,158.11,118,118l40.15-20.07Z"></path>
                </svg>
              </div>
              <h3 className="font-display text-2xl uppercase tracking-wide text-cream mb-3">
                Brand-true research
              </h3>
              <p className="text-cream/70 font-light leading-relaxed mb-6">
                Before a single line is written, it studies your brand tone, past content, target demographics, and category competitors to locate the angle that lands.
              </p>
            </div>

            {/* Interactive Chip Row */}
            <div className="flex flex-wrap gap-2 pt-4 border-t border-light-purple/15">
              {chips.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setActiveChip(c)}
                  className={`px-3 py-1.5 rounded-full text-xs font-mono tracking-wider transition-all ${
                    activeChip === c
                      ? 'bg-light-purple text-[#07010f] font-semibold shadow-[0_0_15px_rgba(186,132,201,0.4)]'
                      : 'bg-dark-purple/50 text-cream/70 border border-light-purple/20 hover:border-light-purple/50'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Card 2: Multilingual & regional */}
          <div className="glass-card p-8 spotlight-box flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-dark-purple/80 border border-light-purple/30 flex items-center justify-center text-light-purple mb-6 shadow-[0_0_20px_rgba(186,132,201,0.25)]">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 256 256">
                  <path d="M247.15,212.42l-56-112a8,8,0,0,0-14.31,0l-21.71,43.43A88,88,0,0,1,108,126.93,103.65,103.65,0,0,0,135.69,64H160a8,8,0,0,0,0-16H104V32a8,8,0,0,0-16,0V48H32a8,8,0,0,0,0,16h87.63A87.76,87.76,0,0,1,96,116.35a87.74,87.74,0,0,1-19-31,8,8,0,1,0-15.08,5.34A103.63,103.63,0,0,0,84,127a87.55,87.55,0,0,1-52,17,8,8,0,0,0,0,16,103.46,103.46,0,0,0,64-22.08,104.18,104.18,0,0,0,51.44,21.31l-26.6,53.19a8,8,0,0,0,14.31,7.16L148.94,192h70.11l13.79,27.58A8,8,0,0,0,240,224a8,8,0,0,0,7.15-11.58ZM156.94,176,184,121.89,211.05,176Z"></path>
                </svg>
              </div>
              <h3 className="font-display text-2xl uppercase tracking-wide text-cream mb-3">
                Multilingual & regional
              </h3>
              <p className="text-cream/70 font-light leading-relaxed mb-6">
                Native voiceover and accurate regional idioms for every geographic market you sell in.
              </p>
            </div>

            {/* Language Ticker Strip */}
            <div className="overflow-hidden rounded-xl bg-dark-purple/40 border border-light-purple/20 p-2.5">
              <div className="flex gap-4 whitespace-nowrap animate-marquee">
                {LANGUAGES.map((lang, idx) => (
                  <span key={idx} className="font-mono text-xs text-light-purple tracking-widest font-medium">
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Card 3: Every platform format */}
          <div className="glass-card p-8 spotlight-box flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-dark-purple/80 border border-light-purple/30 flex items-center justify-center text-light-purple mb-6 shadow-[0_0_20px_rgba(186,132,201,0.25)]">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 256 256">
                  <path d="M200,80v32a8,8,0,0,1-16,0V88H160a8,8,0,0,1,0-16h32A8,8,0,0,1,200,80ZM96,168H72V144a8,8,0,0,0-16,0v32a8,8,0,0,0,8,8H96a8,8,0,0,0,0-16ZM232,56V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56ZM216,200V56H40V200H216Z"></path>
                </svg>
              </div>
              <h3 className="font-display text-2xl uppercase tracking-wide text-cream mb-3">
                Every platform format
              </h3>
              <p className="text-cream/70 font-light leading-relaxed mb-6">
                One master concept automatically re-framed and cut for Reels, Shorts, feeds and YouTube.
              </p>
            </div>

            {/* Interactive Aspect Ratio Selector */}
            <div className="grid grid-cols-4 gap-2">
              {RATIOS.map((r) => (
                <button
                  key={r.label}
                  type="button"
                  onClick={() => setSelectedRatio(r.label)}
                  className={`p-2 rounded-xl text-center border transition-all ${
                    selectedRatio === r.label
                      ? 'bg-light-purple/20 border-light-purple text-cream shadow-[0_0_12px_rgba(186,132,201,0.4)]'
                      : 'bg-[#0d041a] border-white/10 text-cream/60 hover:border-light-purple/30'
                  }`}
                >
                  <span className="block font-mono text-xs font-semibold">{r.label}</span>
                  <span className="block text-[8px] font-mono text-cream/40 truncate">{r.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Card 4: Direct by chat (Wide) */}
          <div className="glass-card p-8 lg:col-span-2 spotlight-box flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-dark-purple/80 border border-light-purple/30 flex items-center justify-center text-light-purple mb-6 shadow-[0_0_20px_rgba(186,132,201,0.25)]">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 256 256">
                  <path d="M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86ZM62,159.5a8.28,8.28,0,0,0-2.26.32L32,168l8.17-27.76a8,8,0,0,0-.63-6,64,64,0,1,1,26.26,26.26A8,8,0,0,0,62,159.5Z"></path>
                </svg>
              </div>
              <h3 className="font-display text-2xl uppercase tracking-wide text-cream mb-3">
                Direct by chat
              </h3>
              <p className="text-cream/70 font-light leading-relaxed mb-6">
                Change shots, voiceover nuance, color grade, and music in plain conversational English. No NLE timeline, no delays.
              </p>
            </div>

            {/* Chat Bubble Mockup */}
            <div className="space-y-3 pt-4 border-t border-light-purple/15">
              <div className="flex justify-end">
                <span className="bg-light-purple/20 border border-light-purple/35 text-cream px-4 py-2 rounded-2xl rounded-tr-sm text-xs font-mono">
                  “Make it warmer, add rain to the window.”
                </span>
              </div>
              <div className="flex justify-start">
                <span className="bg-dark-purple/80 border border-light-purple/25 text-cream/90 px-4 py-2 rounded-2xl rounded-tl-sm text-xs font-mono flex items-center gap-2">
                  <span className="text-mint">✓</span>
                  Grade: Warm 35mm film · Atmosphere: Gentle rain on glass
                </span>
              </div>
            </div>
          </div>

          {/* Card 5: Script & storyboard */}
          <div className="glass-card p-8 spotlight-box flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-dark-purple/80 border border-light-purple/30 flex items-center justify-center text-light-purple mb-6 shadow-[0_0_20px_rgba(186,132,201,0.25)]">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 256 256">
                  <path d="M216,104H102.09L210,75.51a8,8,0,0,0,5.68-9.84l-8.16-30a15.93,15.93,0,0,0-19.42-11.13L35.81,64.74a15.75,15.75,0,0,0-9.7,7.4,15.51,15.51,0,0,0-1.55,12L32,111.56c0,.14,0,.29,0,.44v88a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V112A8,8,0,0,0,216,104Z"></path>
                </svg>
              </div>
              <h3 className="font-display text-2xl uppercase tracking-wide text-cream mb-3">
                Script & storyboard
              </h3>
              <p className="text-cream/70 font-light leading-relaxed mb-6">
                Shot-by-shot plans with precise second-level timing, approved by you prior to final generation.
              </p>
            </div>

            {/* Scene Shot List Preview */}
            <ol className="space-y-2 text-xs font-mono">
              <li className="flex items-center justify-between p-2 rounded-lg bg-dark-purple/40 border border-light-purple/15">
                <span className="text-light-purple">01 // Hook</span>
                <span className="text-cream/50">0:03s</span>
              </li>
              <li className="flex items-center justify-between p-2 rounded-lg bg-dark-purple/40 border border-light-purple/15">
                <span className="text-light-purple">02 // Product reveal</span>
                <span className="text-cream/50">0:06s</span>
              </li>
              <li className="flex items-center justify-between p-2 rounded-lg bg-dark-purple/40 border border-light-purple/15">
                <span className="text-light-purple">03 // Call to action</span>
                <span className="text-cream/50">0:04s</span>
              </li>
            </ol>
          </div>

          {/* Card 6: Continuity QC (Wide) */}
          <div className="glass-card p-8 lg:col-span-3 spotlight-box flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <div className="w-12 h-12 rounded-2xl bg-dark-purple/80 border border-light-purple/30 flex items-center justify-center text-light-purple mb-4 shadow-[0_0_20px_rgba(186,132,201,0.25)]">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 256 256">
                  <path d="M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm0,72c0,37.07-13.66,67.16-40.6,89.42A129.3,129.3,0,0,1,128,223.62a128.25,128.25,0,0,1-38.92-21.81C61.82,179.51,48,149.3,48,112l0-56,160,0ZM82.34,141.66a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32l-56,56a8,8,0,0,1-11.32,0Z"></path>
                </svg>
              </div>
              <h3 className="font-display text-2xl uppercase tracking-wide text-cream mb-2">
                Continuity QC System
              </h3>
              <p className="text-cream/70 font-light leading-relaxed">
                Automated multi-point inspection checks: characters, pack labels, lighting vectors, and color grading maintain frame-to-frame coherence from opening hook to final CTA.
              </p>
            </div>

            {/* QC Check List with Green Checks */}
            <div className="grid grid-cols-2 gap-3 text-xs font-mono">
              <div className="p-3 rounded-xl bg-dark-purple/50 border border-light-purple/20 flex items-center gap-2">
                <span className="text-mint">✓</span>
                <span className="text-cream">Face match lock</span>
              </div>
              <div className="p-3 rounded-xl bg-dark-purple/50 border border-light-purple/20 flex items-center gap-2">
                <span className="text-mint">✓</span>
                <span className="text-cream">Product label fidelity</span>
              </div>
              <div className="p-3 rounded-xl bg-dark-purple/50 border border-light-purple/20 flex items-center gap-2">
                <span className="text-mint">✓</span>
                <span className="text-cream">Color grade coherence</span>
              </div>
              <div className="p-3 rounded-xl bg-dark-purple/50 border border-light-purple/20 flex items-center gap-2">
                <span className="text-mint">✓</span>
                <span className="text-cream">Audio sync verification</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
