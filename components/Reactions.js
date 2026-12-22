import { useState, useEffect } from 'react';

const REACTION_EMOJIS = {
  fire: { emoji: '🔥', label: 'Fire' },
  rocket: { emoji: '🚀', label: 'Rocket' },
  brain: { emoji: '🧠', label: 'Big Brain' },
  heart: { emoji: '❤️', label: 'Love' },
  clap: { emoji: '👏', label: 'Clap' },
};

export default function Reactions({ slug }) {
  const [counts, setCounts] = useState({});
  const [reacted, setReacted] = useState({});
  const [animating, setAnimating] = useState(null);

  useEffect(() => {
    fetch(`/api/reactions?slug=${slug}`)
      .then((r) => r.json())
      .then(setCounts)
      .catch(() => {});

    try {
      const saved = localStorage.getItem(`reactions-${slug}`);
      if (saved) setReacted(JSON.parse(saved));
    } catch {
      /* storage unavailable */
    }
  }, [slug]);

  const handleReaction = async (reaction) => {
    if (reacted[reaction]) return;

    setAnimating(reaction);
    setTimeout(() => setAnimating(null), 600);

    const newReacted = { ...reacted, [reaction]: true };
    setReacted(newReacted);
    try {
      localStorage.setItem(`reactions-${slug}`, JSON.stringify(newReacted));
    } catch {
      /* storage unavailable */
    }

    try {
      const res = await fetch(`/api/reactions?slug=${slug}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reaction }),
      });
      setCounts(await res.json());
    } catch {}
  };

  return (
    <div className="flex flex-wrap justify-center gap-2">
      {Object.entries(REACTION_EMOJIS).map(([key, { emoji, label }]) => {
        const count = counts[key] || 0;
        const done = !!reacted[key];
        return (
          <button
            key={key}
            onClick={() => handleReaction(key)}
            disabled={done}
            title={label}
            aria-label={count > 0 ? `${label}: ${count}` : label}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border font-mono text-[12px] transition-all ${
              done
                ? 'border-ink text-ink cursor-default'
                : 'border-rule-strong text-ink-soft hover:border-ink hover:-translate-y-0.5 active:scale-95'
            } ${animating === key ? 'animate-bounce' : ''}`}
            style={done ? { background: 'color-mix(in oklab, var(--paper-2) 70%, transparent)' } : undefined}
          >
            <span className="text-[16px] leading-none">{emoji}</span>
            {/* Only show a number once there is one: a row of zeros reads as an empty room */}
            {count > 0 && <span className="tabular-nums">{count}</span>}
          </button>
        );
      })}
    </div>
  );
}
