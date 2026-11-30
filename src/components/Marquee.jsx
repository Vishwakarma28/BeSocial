const ROW_1 = [
  "Brand Ads",
  "Product Films",
  "UGC Content",
  "Explainers",
  "Trend Reels",
  "Cinematic Teasers",
  "Founder Stories",
  "Social Cutdowns"
];

const ROW_2 = [
  "Script to Final Cut",
  "Multilingual VO",
  "16:9 & 9:16 Cuts",
  "Chat Directing",
  "Continuity QC",
  "Agency Grade",
  "Studio Scale",
  "4K Master"
];

export default function Marquee() {
  return (
    <section className="py-14 relative overflow-hidden border-y border-light-purple/15 bg-[#0a0214]/60 backdrop-blur-md">
      {/* Subtle Glow Behind Marquee */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-20 bg-light-purple/10 blur-[80px] pointer-events-none"></div>

      {/* Row 1: Leftward */}
      <div className="flex overflow-hidden select-none mb-4">
        <div className="flex items-center gap-8 whitespace-nowrap animate-marquee">
          {ROW_1.concat(ROW_1).concat(ROW_1).map((item, idx) => (
            <div key={idx} className="flex items-center gap-6">
              <span className="text-light-purple text-lg text-shadow-glow">✦</span>
              <span className="font-display text-2xl sm:text-3xl uppercase tracking-wider text-cream/90 hover:text-light-purple transition-colors">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Rightward (marquee-reverse from Labstenbo) */}
      <div className="flex overflow-hidden select-none">
        <div className="flex items-center gap-8 whitespace-nowrap animate-marquee-reverse">
          {ROW_2.concat(ROW_2).concat(ROW_2).map((item, idx) => (
            <div key={idx} className="flex items-center gap-6">
              <span className="text-dark-purple bg-light-purple/20 border border-light-purple/40 px-2.5 py-0.5 rounded-full text-xs font-mono tracking-widest uppercase">
                {item}
              </span>
              <span className="text-cream/30 text-sm">/</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
