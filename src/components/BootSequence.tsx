import { useEffect, useState } from 'react';

const LINES = [
  'booting vrma8.github.io ...',
  '[ ok ] mounting /projects',
  '[ ok ] loading security modules',
  '[ ok ] starting interactive shell',
  'access granted. welcome.',
];

function shouldBoot() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  return !sessionStorage.getItem('booted');
}

export function BootSequence() {
  const [visible, setVisible] = useState(shouldBoot);
  const [count, setCount] = useState(1);

  useEffect(() => {
    if (!visible) return;
    const done = () => {
      sessionStorage.setItem('booted', '1');
      setVisible(false);
    };
    const tick = setInterval(() => setCount((c) => c + 1), 260);
    const end = setTimeout(done, 1700);
    window.addEventListener('keydown', done);
    return () => {
      clearInterval(tick);
      clearTimeout(end);
      window.removeEventListener('keydown', done);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-black flex items-center justify-center p-6 font-mono text-sm cursor-pointer"
      onClick={() => {
        sessionStorage.setItem('booted', '1');
        setVisible(false);
      }}
    >
      <div className="w-full max-w-md space-y-1 text-neutral-300">
        {LINES.slice(0, count).map((line) => (
          <p key={line} className={line.startsWith('access') ? 'text-emerald-400 font-bold' : ''}>{line}</p>
        ))}
        <span className="inline-block w-2 h-4 bg-emerald-400 animate-pulse" />
        <p className="pt-6 text-xs text-neutral-600">click or press any key to skip</p>
      </div>
    </div>
  );
}
