import { useCallback, useEffect, useRef, useState } from 'react';
import { copyText } from '../lib/utils';

/** Copies text and exposes a short-lived status for button feedback. */
export function useCopy(timeout = 2200) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = useCallback(
    async (text: string) => {
      const ok = await copyText(text);
      setStatus(ok ? 'copied' : 'failed');
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setStatus('idle'), timeout);
      return ok;
    },
    [timeout],
  );

  return { status, copy };
}
