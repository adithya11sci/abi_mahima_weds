import { motion } from 'framer-motion';
import { Music2, VolumeX } from 'lucide-react';

interface Props {
  playing: boolean;
  onToggle: () => void;
}

export function MusicToggle({ playing, onToggle }: Props) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex h-12 w-12 sm:right-5 items-center justify-center rounded-full border border-gold-300/70 bg-wine-800 text-gold-200 shadow-glow"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileTap={{ scale: 0.9 }}
      aria-label={playing ? 'Pause music' : 'Play music'}
      aria-pressed={playing}
    >
      {playing && (
        <span className="absolute inset-0 animate-ping rounded-full border border-gold-300/50" aria-hidden="true" />
      )}
      {playing ? <Music2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
    </motion.button>
  );
}
