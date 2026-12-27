const TECH = ['C', 'x86_64 Assembly', 'Python', 'TypeScript', 'React', 'Next.js', 'PostgreSQL', 'Docker', 'Linux', 'Burp Suite', 'Nmap', 'Wireshark', 'Metasploit', 'WebRTC'];

export function TechMarquee() {
  return (
    <div className="relative border-y border-neutral-800 bg-black/60 py-4 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <div className="marquee flex w-max">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 font-mono text-sm text-neutral-400">
            {TECH.map((t) => (
              <li key={t} className="flex items-center gap-8 pr-8 whitespace-nowrap">
                {t}<span className="text-emerald-500">/</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
