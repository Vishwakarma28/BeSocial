import { useState } from 'react';

export default function CTA() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setSubmitted(true);
  };

  return (
    <section id="access" className="py-28 relative overflow-hidden">
      {/* Labstenbo Centered Breathing Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-gradient-to-r from-dark-purple/70 via-light-purple/20 to-dark-purple/70 blur-[130px] rounded-full pointer-events-none"></div>

      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto rounded-3xl p-8 sm:p-14 bg-[#0d041a]/85 backdrop-blur-2xl border border-light-purple/35 text-center relative overflow-hidden shadow-[0_30px_90px_rgba(40,6,68,0.7)] animate-breathe">
          
          {/* Subtle oversized background mark from sceneh */}
          <div className="absolute -top-12 -right-12 w-64 h-64 opacity-10 pointer-events-none">
            <img src="/brand/mark.webp" alt="" className="w-full h-full object-contain" />
          </div>

          <p className="eyebrow justify-center mb-4">
            <span className="w-2 h-2 rounded-full bg-light-purple"></span>
            Early Access
          </p>

          <h2 className="font-display text-4xl sm:text-6xl uppercase tracking-tight text-cream mb-4">
            Your next campaign is <br />
            <span className="accent-serif text-light-purple lowercase">one brief away.</span>
          </h2>

          <p className="text-cream/70 font-light text-base max-w-lg mx-auto mb-8">
            Join the waitlist for private beta access. Founding agency and brand teams receive lifetime grandfathered pricing.
          </p>

          {submitted ? (
            <div className="p-4 rounded-2xl bg-mint/15 border border-mint/40 text-mint font-mono text-sm inline-flex items-center gap-2 max-w-md mx-auto">
              <span>✓</span>
              <span>You're on the priority list! We'll reach out shortly.</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="max-w-md mx-auto flex flex-col sm:flex-row items-center gap-2 p-1.5 rounded-full bg-[#07010f]/90 border border-light-purple/30 focus-within:border-light-purple transition-all shadow-inner"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter work email..."
                className="w-full px-5 py-3 bg-transparent text-sm font-mono text-cream placeholder-cream/40 focus:outline-none"
              />
              <button
                type="submit"
                className="w-full sm:w-auto btn-primary !py-2.5 !px-6 text-xs font-mono uppercase tracking-wider shrink-0"
              >
                <span>Get Early Access</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" fill="currentColor" viewBox="0 0 256 256">
                  <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"></path>
                </svg>
              </button>
            </form>
          )}

          <p className="text-[11px] font-mono text-cream/40 mt-4">
            No payment details required. Private beta rollout.
          </p>
        </div>
      </div>
    </section>
  );
}
