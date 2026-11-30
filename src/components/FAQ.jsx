import { useState } from 'react';

const FAQS = [
  {
    q: 'What is sceneh.ai?',
    a: 'sceneh.ai is an AI marketing video officer. You give it one brief and it handles the research, strategy, script, storyboard, voice, edit and QC, then hands you a finished film you can keep directing by chat.'
  },
  {
    q: 'Who is it for?',
    a: 'Brands, agencies, creators, marketers and studios who need more high-quality video than their team or budget can produce the traditional way.'
  },
  {
    q: 'Do I keep creative control?',
    a: 'Always. You approve the storyboard before anything renders, and every shot, line, voice and music cue stays editable, even after export.'
  },
  {
    q: 'Which languages and formats are supported?',
    a: 'Multilingual and regional language support for voiceover and captions in 40+ languages, with cuts for every major platform ratio, from 9:16 Reels and Shorts to 16:9 YouTube.'
  },
  {
    q: 'When can I get access?',
    a: 'sceneh.ai is in private beta. Join the waitlist and we will reach out as new seats open. Founding teams get lifetime pricing.'
  }
];

export default function FAQ({ onOpenWaitlist }) {
  const [openIdx, setOpenIdx] = useState(0);

  const toggle = (idx) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-28 relative overflow-hidden">
      {/* Background Glow */}
      <div className="ambient-blob-1"></div>

      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Title Column */}
          <div className="lg:col-span-5">
            <p className="eyebrow">
              <span className="w-2 h-2 rounded-full bg-light-purple"></span>
              FAQ
            </p>
            <h2 className="section-title mb-4">
              Questions, <br />
              <span className="accent-serif">answered.</span>
            </h2>
            <p className="text-cream/70 font-light text-base leading-relaxed mb-6">
              Anything else? Join the waitlist and tell us what you want to make. We read every note.
            </p>

            <button
              type="button"
              onClick={onOpenWaitlist}
              className="btn-secondary text-xs font-mono uppercase tracking-wider"
            >
              Ask A Question
            </button>
          </div>

          {/* Right Accordion List */}
          <div className="lg:col-span-7 space-y-4">
            {FAQS.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={idx}
                  className={`glass-card rounded-2xl border transition-all duration-300 ${
                    isOpen
                      ? 'border-light-purple/60 bg-[#0e041a] shadow-[0_8px_30px_rgba(40,6,68,0.4)]'
                      : 'border-light-purple/15 hover:border-light-purple/35'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggle(idx)}
                    className="w-full text-left p-6 flex items-center justify-between gap-4"
                  >
                    <span className="font-display text-lg uppercase tracking-wide text-cream">
                      {faq.q}
                    </span>
                    <span
                      className={`w-8 h-8 rounded-full border border-light-purple/30 flex items-center justify-center text-light-purple transition-transform duration-300 shrink-0 ${
                        isOpen ? 'rotate-45 bg-light-purple text-black' : ''
                      }`}
                    >
                      +
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 text-sm font-light text-cream/75 leading-relaxed border-t border-light-purple/10 animate-in fade-in duration-200">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
