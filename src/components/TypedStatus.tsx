import { useEffect, useState } from 'react';

const PHRASES = [
  'building an x86_64 kernel from scratch',
  'breaking web apps (ethically)',
  'shipping real-time voice AI',
  'leading security workshops at SHIELD NITH',
];

export function TypedStatus() {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const phrase = PHRASES[index];

  useEffect(() => {
    const full = !deleting && length === phrase.length;
    const timer = setTimeout(() => {
      if (full) setDeleting(true);
      else if (deleting && length === 0) {
        setDeleting(false);
        setIndex((i) => (i + 1) % PHRASES.length);
      } else setLength((l) => l + (deleting ? -1 : 1));
    }, full ? 1600 : deleting ? 25 : 55);
    return () => clearTimeout(timer);
  }, [length, deleting, phrase]);

  return (
    <p className="font-mono text-sm sm:text-base text-emerald-400 min-h-[3rem] sm:min-h-[1.5rem]" aria-label={PHRASES.join(', ')}>
      <span aria-hidden>
        $ currently: {phrase.slice(0, length)}
        <span className="inline-block w-2 h-4 ml-0.5 bg-emerald-400 align-middle animate-pulse" />
      </span>
    </p>
  );
}
