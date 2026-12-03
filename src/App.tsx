import { MotionConfig } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { wedding } from './config/wedding';
import { Hero } from './components/Hero';
import { Couple } from './components/Couple';
import { Announcements } from './components/Announcements';
import { Events } from './components/Events';
import { Countdown } from './components/Countdown';
import { Location } from './components/Location';
import { CaughtOnCamera } from './components/CaughtOnCamera';
import { Polls } from './components/Polls';
import { Gift } from './components/Gift';
import { Rsvp } from './components/Rsvp';
import { Finale } from './components/Finale';
import { MusicToggle } from './components/MusicToggle';
import { Admin } from './components/Admin';

function useHashRoute() {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const onHash = () => setHash(window.location.hash);
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  return hash;
}

function Invitation() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const startMusic = useCallback(() => {
    if (!wedding.music) return;
    if (!audioRef.current) {
      audioRef.current = new Audio(wedding.music);
      audioRef.current.loop = true;
      audioRef.current.volume = 0.5;
    }
    audioRef.current
      .play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  }, []);

  const toggleMusic = () => {
    if (playing) {
      audioRef.current?.pause();
      setPlaying(false);
    } else {
      startMusic();
    }
  };

  useEffect(() => () => audioRef.current?.pause(), []);

  return (
    <>
      <main>
        <Hero />
        <Couple />
        <CaughtOnCamera />
        <Announcements />
        <Events />
        <Polls />
        <Countdown />
        <Location />
        <Gift />
        <Rsvp />
        <Finale />
      </main>
      {/* Music only ever starts when the guest taps this button (browser autoplay rules). */}
      {wedding.music && <MusicToggle playing={playing} onToggle={toggleMusic} />}
    </>
  );
}

export default function App() {
  const hash = useHashRoute();
  return <MotionConfig reducedMotion="user">{hash.startsWith('#/admin') ? <Admin /> : <Invitation />}</MotionConfig>;
}
