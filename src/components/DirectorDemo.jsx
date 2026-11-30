import { useState } from 'react';

const SHOTS = [
  { id: 1, type: 'WS', title: 'Bedroom', poster: '/posters/delulu_1.webp' },
  { id: 2, type: 'MS', title: 'Booth', poster: '/posters/ghost_film.webp' },
  { id: 3, type: 'CU', title: 'Pour', poster: '/posters/street_seller.webp' },
  { id: 4, type: 'Insert', title: 'Pack', poster: '/posters/goat_shot.webp' }
];

const INITIAL_MESSAGES = [
  {
    sender: 'user',
    text: 'Make the hook faster. Cut to the product by second 2.'
  },
  {
    sender: 'ai',
    status: 'Scene 1 trimmed → 2.1s',
    text: 'Done. Cold-pour macro moved up. Want a warmer colour grade on the whole cut?'
  },
  {
    sender: 'user',
    text: 'Yes, and switch the voice to Hindi, energetic female.'
  },
  {
    sender: 'ai',
    status: 'Grade: warm film · Voice: HI · Aisha',
    text: 'Re-rendering 4 scenes. Your new cut will be ready in about 40 seconds.'
  }
];

export default function DirectorDemo({ onOpenWaitlist }) {
  const [selectedShot, setSelectedShot] = useState(2);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const quickPrompts = [
    'Make it punchier',
    'Add rain & ambient thunder',
    'Switch voice to French male',
    'Boost pacing 15%'
  ];

  const handleSendMessage = (textToSend) => {
    const text = textToSend || inputValue;
    if (!text.trim()) return;

    const userMsg = { sender: 'user', text };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      let aiResponse = {
        sender: 'ai',
        status: `Applied: "${text.slice(0, 24)}..."`,
        text: `Got it. Directing scene updates. Re-rendering timeline with the new parameters.`
      };

      if (text.toLowerCase().includes('rain')) {
        aiResponse.status = 'Atmosphere: Rain on glass · Grade: Moody';
        aiResponse.text = 'Added subtle rain streaks and ambient drops sound cue. Looks cinematic.';
      } else if (text.toLowerCase().includes('voice') || text.toLowerCase().includes('french')) {
        aiResponse.status = 'Voice: FR · Laurent (Natural)';
        aiResponse.text = 'Voiceover regenerated in native Parisian French with matched syllable timing.';
      } else if (text.toLowerCase().includes('punch') || text.toLowerCase().includes('pacing')) {
        aiResponse.status = 'Hook pacing accelerated by 22%';
        aiResponse.text = 'Trimming pauses between cuts. Total video runtime reduced to 18.2s.';
      }

      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <section id="director" className="py-28 relative overflow-hidden bg-[#07010f]">
      {/* Background Glow */}
      <div className="absolute bottom-10 right-10 w-[600px] h-[600px] bg-dark-purple/40 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Description Column */}
          <div className="lg:col-span-5">
            <p className="eyebrow">
              <span className="w-2 h-2 rounded-full bg-light-purple"></span>
              End-to-End Control
            </p>
            <h2 className="section-title mb-6">
              AI plans it. <br />
              <span className="accent-serif">You perfect it.</span>
            </h2>
            <p className="text-cream/75 font-light leading-relaxed text-base sm:text-lg mb-8">
              Talk to it like your own personal video director. Don’t settle for raw model hallucinations—shape the cut. Say <strong className="text-light-purple font-medium">“make it warmer, add rain”</strong> and it’s done. Shots, voiceover, and soundtrack change on the fly.
            </p>

            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3 text-sm font-mono text-cream/80">
                <span className="w-5 h-5 rounded-full bg-light-purple/20 border border-light-purple/40 flex items-center justify-center text-light-purple text-xs">✓</span>
                Scene-level edits without starting over
              </li>
              <li className="flex items-center gap-3 text-sm font-mono text-cream/80">
                <span className="w-5 h-5 rounded-full bg-light-purple/20 border border-light-purple/40 flex items-center justify-center text-light-purple text-xs">✓</span>
                Swap voice, dialect and music instantly
              </li>
              <li className="flex items-center gap-3 text-sm font-mono text-cream/80">
                <span className="w-5 h-5 rounded-full bg-light-purple/20 border border-light-purple/40 flex items-center justify-center text-light-purple text-xs">✓</span>
                Every iteration version-controlled
              </li>
            </ul>

            <button
              type="button"
              className="btn-primary"
              onClick={onOpenWaitlist}
            >
              <span>Test Chat Director</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256">
                <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"></path>
              </svg>
            </button>
          </div>

          {/* Right Interactive Chat Director UI */}
          <div className="lg:col-span-7">
            <div className="glass-card border-light-purple/30 rounded-3xl overflow-hidden shadow-[0_25px_70px_rgba(40,6,68,0.6)]">
              {/* Chat Header */}
              <div className="px-6 py-4 bg-[#0d041a] border-b border-light-purple/20 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="live-dot"></span>
                  <span className="font-display uppercase tracking-wider text-sm text-cream">
                    AI Video Director
                  </span>
                  {isTyping && (
                    <span className="text-xs font-mono text-light-purple flex items-center gap-1">
                      typing<span className="animate-bounce">.</span><span className="animate-bounce delay-100">.</span><span className="animate-bounce delay-200">.</span>
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-mint"></span>
                  <span className="text-[11px] font-mono text-cream/60">Ready · v2.4</span>
                </div>
              </div>

              {/* Shot Selection Bar */}
              <div className="p-4 bg-dark-purple/30 border-b border-light-purple/15">
                <p className="text-[10px] font-mono uppercase tracking-widest text-cream/50 mb-2">
                  Select shot to direct:
                </p>
                <div className="grid grid-cols-4 gap-2">
                  {SHOTS.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSelectedShot(s.id)}
                      className={`relative rounded-xl overflow-hidden aspect-video border transition-all ${
                        selectedShot === s.id
                          ? 'border-light-purple ring-2 ring-light-purple/50 scale-[1.02]'
                          : 'border-white/10 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={s.poster} alt={s.title} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/40 flex items-end p-1.5">
                        <span className="text-[9px] font-mono text-cream font-medium truncate">
                          {s.type} · {s.title}
                        </span>
                      </div>
                      {selectedShot === s.id && (
                        <span className="absolute top-1 right-1 px-1.5 py-0.5 rounded-full bg-light-purple text-[8px] font-mono text-black font-semibold">
                          Selected
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Chat Messages Thread */}
              <div className="p-6 space-y-4 max-h-[300px] overflow-y-auto">
                {messages.map((m, idx) => (
                  <div
                    key={idx}
                    className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    {m.status && (
                      <span className="text-[10px] font-mono text-mint bg-mint/10 border border-mint/20 px-2.5 py-0.5 rounded-full mb-1 flex items-center gap-1">
                        ✓ {m.status}
                      </span>
                    )}
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-sans leading-relaxed ${
                        m.sender === 'user'
                          ? 'bg-light-purple/20 border border-light-purple/40 text-cream rounded-tr-sm'
                          : 'bg-dark-purple/70 border border-light-purple/20 text-cream/90 rounded-tl-sm'
                      }`}
                    >
                      {m.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick Suggestion Pills */}
              <div className="px-6 py-2 bg-[#0d041a]/60 border-t border-light-purple/10 flex gap-2 overflow-x-auto pb-3">
                {quickPrompts.map((p, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSendMessage(p)}
                    className="whitespace-nowrap px-3 py-1 rounded-full text-[10px] font-mono text-light-purple bg-dark-purple/50 border border-light-purple/30 hover:bg-light-purple hover:text-black transition-colors"
                  >
                    + {p}
                  </button>
                ))}
              </div>

              {/* Interactive Chat Input Field */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="p-4 bg-[#0d041a] border-t border-light-purple/20 flex items-center gap-3"
              >
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Message your video director (e.g., 'Make it punchier')..."
                  className="flex-1 bg-dark-purple/30 border border-light-purple/20 rounded-full px-5 py-2.5 text-xs font-mono text-cream placeholder-cream/40 focus:outline-none focus:border-light-purple transition-colors"
                />
                <button
                  type="submit"
                  className="w-10 h-10 rounded-full bg-cream text-black hover:bg-light-purple transition-colors flex items-center justify-center shrink-0 shadow-md"
                  aria-label="Send message"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 256 256">
                    <path d="M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z"></path>
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
