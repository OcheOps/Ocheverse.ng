// Single source for "what I'm doing now": the /now page, the homepage press
// strip and the homepage hero card all read this. Edit the gist (now.json)
// and every surface updates on its next revalidate.
const GIST_ID = "b5f56f22ac86666cba5f33034ca087b8";
const GIST_URL = `https://gist.githubusercontent.com/OcheOps/${GIST_ID}/raw/now.json`;

export const NOW_FALLBACK = {
  lastUpdated: "May 2026",
  location: "Nigeria",
  sections: [
    {
      title: "Building",
      icon: "🔧",
      items: [
        "Scaling Ocheverse.ng, my personal engineering hub",
        "Self-hosted infrastructure: monitoring, VPN tunnels, and secret management with HashiCorp Vault",
        "Open source CLI tools in Go",
      ],
    },
    {
      title: "Learning",
      icon: "📚",
      items: [
        "Deep-diving into distributed systems internals",
        "Kubernetes operators and custom controllers",
        "Writing more consistently on Substack",
      ],
    },
    {
      title: "Reading",
      icon: "📖",
      items: [
        "Designing Data-Intensive Applications by Martin Kleppmann",
        "The Staff Engineer's Path by Tanya Reilly",
      ],
    },
    {
      title: "Listening",
      icon: "🎧",
      items: [
        "Ship It! (Changelog podcast)",
        "Afrobeats & lo-fi while deploying",
      ],
    },
    {
      title: "Life",
      icon: "⚡",
      items: [
        "Liverpool FC, through thick and thin",
        "Finding stillness in the terminal",
        "Trying to touch grass occasionally",
      ],
    },
  ],
};

export async function fetchNow() {
  try {
    const res = await fetch(`${GIST_URL}?t=${Date.now()}`, { cache: "no-store" });
    if (res.ok) {
      const parsed = await res.json();
      if (parsed && Array.isArray(parsed.sections)) return parsed;
    }
  } catch (e) {
    console.warn("[now] Gist fetch failed, using fallback:", e.message);
  }
  return NOW_FALLBACK;
}
