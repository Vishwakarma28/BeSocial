import { useRef } from 'react';

export default function SoundController({ onToggleSound, isSoundOn }) {
  const audioCtxRef = useRef(null);
  const oscillatorRef = useRef(null);
  const gainNodeRef = useRef(null);

  const startAmbientAudio = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioContext();
      }
      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }

      // Create warm ambient drone (synthesized chord)
      const osc1 = audioCtxRef.current.createOscillator();
      const osc2 = audioCtxRef.current.createOscillator();
      const gain = audioCtxRef.current.createGain();

      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(110, audioCtxRef.current.currentTime); // A2

      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(164.81, audioCtxRef.current.currentTime); // E3

      gain.gain.setValueAtTime(0.001, audioCtxRef.current.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.04, audioCtxRef.current.currentTime + 2);

      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(audioCtxRef.current.destination);

      osc1.start();
      osc2.start();

      oscillatorRef.current = [osc1, osc2];
      gainNodeRef.current = gain;
    } catch (e) {
      console.warn('AudioContext not allowed without user interaction', e);
    }
  };

  const stopAmbientAudio = () => {
    if (gainNodeRef.current && audioCtxRef.current) {
      gainNodeRef.current.gain.exponentialRampToValueAtTime(0.0001, audioCtxRef.current.currentTime + 0.5);
      setTimeout(() => {
        if (oscillatorRef.current) {
          oscillatorRef.current.forEach(osc => {
            try { osc.stop(); } catch(e) {}
          });
          oscillatorRef.current = null;
        }
      }, 500);
    }
  };

  const handleToggle = () => {
    const nextState = !isSoundOn;
    onToggleSound(nextState);
    if (nextState) {
      startAmbientAudio();
    } else {
      stopAmbientAudio();
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="axis-sound-pill group"
      aria-label={isSoundOn ? "Mute audio" : "Enable sound"}
    >
      <div className="flex items-center gap-[3px] h-4">
        {isSoundOn ? (
          <>
            <span className="sound-wave-bar"></span>
            <span className="sound-wave-bar"></span>
            <span className="sound-wave-bar"></span>
            <span className="sound-wave-bar"></span>
          </>
        ) : (
          <div className="w-2 h-2 rounded-full bg-light-purple/40 group-hover:bg-light-purple transition-colors"></div>
        )}
      </div>

      <span className="text-[11px] font-mono tracking-widest uppercase text-cream/90 group-hover:text-cream font-medium">
        {isSoundOn ? "Sound On" : "Sound Off"}
      </span>

      <span className="text-light-purple text-[10px] ml-1 opacity-75 group-hover:opacity-100 transition-opacity">
        [AXIS AUDIO]
      </span>
    </button>
  );
}
