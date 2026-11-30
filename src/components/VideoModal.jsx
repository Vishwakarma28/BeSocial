import { useEffect, useRef } from 'react';

export default function VideoModal({ video, onClose }) {
  const modalVideoRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    if (modalVideoRef.current) {
      modalVideoRef.current.play().catch(() => {});
    }
  }, [video]);

  if (!video) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-2xl animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full bg-[#0d041a] border border-light-purple/40 rounded-3xl overflow-hidden shadow-[0_25px_80px_rgba(40,6,68,0.9)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-light-purple/20 flex items-center justify-between bg-[#07010f]/80">
          <div className="flex items-center gap-3">
            <span className="live-dot"></span>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-light-purple block">
                {video.category || video.format || 'Cinematic Master'}
              </span>
              <h3 className="font-display text-xl uppercase tracking-wide text-cream">
                {video.title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-full border border-light-purple/30 bg-dark-purple/50 text-cream hover:text-light-purple hover:border-light-purple transition-all flex items-center justify-center"
            aria-label="Close video"
          >
            ✕
          </button>
        </div>

        {/* Video Player */}
        <div className="aspect-video bg-black relative">
          <video
            ref={modalVideoRef}
            src={video.video}
            poster={video.poster}
            controls
            autoPlay
            playsInline
            className="w-full h-full object-contain"
          />
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-5 bg-[#07010f]/90 border-t border-light-purple/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-cream/70">
          <span>{video.description || 'Generated from single creative brief with sceneh.ai'}</span>
          <span className="text-light-purple flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-mint"></span>
            4K UHD · Stereo Audio · Continuous QC
          </span>
        </div>
      </div>
    </div>
  );
}
