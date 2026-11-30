export default function Footer({ onOpenWaitlist }) {
  return (
    <footer className="pt-20 pb-12 border-t border-light-purple/15 bg-[#05010a] relative overflow-hidden">
      {/* Background oversized wordmark from sceneh */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none select-none opacity-[0.03] text-cream text-[18vw] font-display uppercase tracking-widest leading-none whitespace-nowrap">
        sceneh.ai
      </div>

      <div className="container-custom relative z-10">
        {/* Top Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-14 border-b border-light-purple/10">
          <div>
            <a className="flex items-center gap-3 mb-2" href="#top">
              <img alt="" width="24" height="24" src="/brand/mark.webp" />
              <span className="font-display text-2xl uppercase tracking-wider text-cream">
                sceneh<span className="text-light-purple">.ai</span>
              </span>
            </a>
            <p className="text-xs font-mono text-cream/60">
              AI marketing videos, made from one brief.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenWaitlist}
            className="btn-secondary !text-xs !py-2 !px-5 font-mono uppercase tracking-wider"
          >
            Join The Waitlist →
          </button>
        </div>

        {/* Navigation Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 py-14 border-b border-light-purple/10 text-xs font-mono">
          <div>
            <h4 className="text-light-purple uppercase tracking-widest font-semibold mb-4">
              Network
            </h4>
            <ul className="space-y-2.5 text-cream/60">
              <li className="flex items-center gap-2">
                <span>Instagram</span>
                <span className="text-[9px] px-1.5 py-0.2 bg-light-purple/15 text-light-purple rounded border border-light-purple/30">
                  Soon
                </span>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/sceneh-ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-light-purple transition-colors flex items-center gap-1"
                >
                  LinkedIn ↗
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-light-purple uppercase tracking-widest font-semibold mb-4">
              Inquiries
            </h4>
            <ul className="space-y-2.5 text-cream/60">
              <li><a href="#access" className="hover:text-light-purple transition-colors">New Business</a></li>
              <li><a href="#access" className="hover:text-light-purple transition-colors">Press & Media</a></li>
              <li><a href="#access" className="hover:text-light-purple transition-colors">Careers & Studio</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-light-purple uppercase tracking-widest font-semibold mb-4">
              HQ
            </h4>
            <address className="not-italic text-cream/60 leading-relaxed">
              sceneh.ai Labs <br />
              Mumbai, India
            </address>
          </div>

          <div>
            <h4 className="text-light-purple uppercase tracking-widest font-semibold mb-4">
              Legal
            </h4>
            <ul className="space-y-2.5 text-cream/60">
              <li><a href="#" className="hover:text-light-purple transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-light-purple transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-cream/50">
          <p>© 2026 sceneh.ai Labs. All rights reserved.</p>
          <a
            href="#top"
            className="hover:text-light-purple transition-colors flex items-center gap-1.5"
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
