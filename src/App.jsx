import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import VerticalSeriesShowcase from './components/VerticalSeriesShowcase';
import DirectorDemo from './components/DirectorDemo';
import Showcase from './components/Showcase';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import SoundController from './components/SoundController';
import VideoModal from './components/VideoModal';
import WaitlistModal from './components/WaitlistModal';

export default function App() {
  const [isSoundOn, setIsSoundOn] = useState(false);
  const [activeModalVideo, setActiveModalVideo] = useState(null);
  const [isWaitlistOpen, setIsWaitlistOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#07010f] text-[#fcfaf2] selection:bg-[#ba84c9] selection:text-black">
      {/* Interactive Custom Cursor */}
      <CustomCursor />

      {/* Labstenbo Ambient Atmospheric Gradient Layer */}
      <div className="ambient-glow-layer">
        <div className="ambient-blob-1"></div>
        <div className="ambient-blob-2"></div>
        <div className="ambient-blob-3"></div>
      </div>

      {/* Subtle Noise / Grain Overlay */}
      <div className="grain-overlay"></div>

      {/* Main Content Layout */}
      <div className="relative z-10">
        <Navbar onOpenWaitlist={() => setIsWaitlistOpen(true)} />

        <main>
          {/* Hero Section */}
          <Hero
            isSoundOn={isSoundOn}
            onToggleSound={setIsSoundOn}
            onOpenWaitlist={() => setIsWaitlistOpen(true)}
          />

          {/* Marquee Section */}
          <Marquee />

          {/* How It Works Section */}
          <HowItWorks />

          {/* Features Section */}
          <Features />

          {/* Axis AI Vertical Series Showcase */}
          <VerticalSeriesShowcase
            isSoundOn={isSoundOn}
            onSelectVideo={(video) => setActiveModalVideo(video)}
          />

          {/* Chat Video Director Demo */}
          <DirectorDemo onOpenWaitlist={() => setIsWaitlistOpen(true)} />

          {/* Cinematic Showcase Portfolio */}
          <Showcase
            isSoundOn={isSoundOn}
            onSelectVideo={(video) => setActiveModalVideo(video)}
          />

          {/* FAQ Accordion */}
          <FAQ onOpenWaitlist={() => setIsWaitlistOpen(true)} />

          {/* Final Early Access CTA */}
          <CTA />
        </main>

        {/* Agency Footer */}
        <Footer onOpenWaitlist={() => setIsWaitlistOpen(true)} />
      </div>

      {/* Axis AI Studios Sound Widget (Bottom-Right) */}
      <SoundController
        isSoundOn={isSoundOn}
        onToggleSound={setIsSoundOn}
      />

      {/* Modal Video Player Lightbox */}
      <VideoModal
        video={activeModalVideo}
        onClose={() => setActiveModalVideo(null)}
      />

      {/* Waitlist Modal */}
      <WaitlistModal
        isOpen={isWaitlistOpen}
        onClose={() => setIsWaitlistOpen(false)}
      />
    </div>
  );
}
