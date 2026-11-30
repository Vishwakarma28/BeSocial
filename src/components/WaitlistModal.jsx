import { useState } from 'react';

export default function WaitlistModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    format: 'Brand Ads & Social Cutdowns'
  });
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 2400);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative max-w-lg w-full bg-[#0d041a] border border-light-purple/40 rounded-3xl p-8 shadow-[0_25px_80px_rgba(40,6,68,0.9)] animate-breathe"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full border border-light-purple/30 text-cream/70 hover:text-light-purple flex items-center justify-center"
        >
          ✕
        </button>

        {isSuccess ? (
          <div className="text-center py-10">
            <div className="w-16 h-16 rounded-full bg-mint/20 border border-mint mx-auto flex items-center justify-center text-mint text-2xl mb-4">
              ✓
            </div>
            <h3 className="font-display text-2xl uppercase tracking-wide text-cream mb-2">
              You're on the list!
            </h3>
            <p className="text-xs font-mono text-cream/70">
              Welcome to sceneh.ai private beta. Check your inbox for access credentials.
            </p>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <span className="font-mono text-xs text-light-purple tracking-widest uppercase block mb-1">
                Private Beta Access
              </span>
              <h3 className="font-display text-3xl uppercase tracking-wide text-cream">
                Join The Waitlist
              </h3>
              <p className="text-xs text-cream/60 font-light mt-1">
                Early access with lifetime grandfathered studio pricing.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-cream/70 mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Alex Rivera"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#07010f] border border-light-purple/25 rounded-xl px-4 py-2.5 text-xs font-mono text-cream focus:outline-none focus:border-light-purple transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-cream/70 mb-1.5">
                  Work Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="alex@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#07010f] border border-light-purple/25 rounded-xl px-4 py-2.5 text-xs font-mono text-cream focus:outline-none focus:border-light-purple transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-cream/70 mb-1.5">
                  Brand or Agency
                </label>
                <input
                  type="text"
                  placeholder="Acme Studio"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full bg-[#07010f] border border-light-purple/25 rounded-xl px-4 py-2.5 text-xs font-mono text-cream focus:outline-none focus:border-light-purple transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-cream/70 mb-1.5">
                  Primary Video Need
                </label>
                <select
                  value={formData.format}
                  onChange={(e) => setFormData({ ...formData, format: e.target.value })}
                  className="w-full bg-[#07010f] border border-light-purple/25 rounded-xl px-4 py-2.5 text-xs font-mono text-cream focus:outline-none focus:border-light-purple transition-colors"
                >
                  <option value="Brand Ads & Social Cutdowns">Brand Ads & Social Cutdowns</option>
                  <option value="Product Launch Films">Product Launch Films</option>
                  <option value="Vertical Series & Reels">Vertical Series & Reels</option>
                  <option value="Animated Explainers">Animated Explainers</option>
                  <option value="Founder Stories">Founder Stories</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full btn-primary !py-3 mt-4 text-xs font-mono uppercase tracking-wider"
              >
                <span>Request Early Access Seat</span>
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="currentColor" viewBox="0 0 256 256">
                  <path d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"></path>
                </svg>
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
