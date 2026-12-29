import { useEffect, useState } from 'react';

const fmt = typeof Intl !== 'undefined'
  ? new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })
  : null;

/** Live time in Thiruvananthapuram (IST). Renders "--:--:--" on the server so hydration matches. */
export function useLocalTime() {
  const [time, setTime] = useState('--:--:--');
  useEffect(() => {
    const tick = () => setTime(fmt ? fmt.format(new Date()) : new Date().toLocaleTimeString());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}
