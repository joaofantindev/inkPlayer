export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const total = Math.floor(seconds);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h > 0) return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function titleFromPath(path: string): string {
  const base = path.split("/").pop() || path;
  return base.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim() || "Faixa desconhecida";
}

export function guessArtist(name: string): string {
  // Common patterns: "Artist - Title", "Artist_Title"
  const parts = name.split(" - ");
  if (parts.length >= 2) return parts[0].trim();
  return "Artista desconhecido";
}

export function guessTitle(name: string): string {
  const clean = name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
  const parts = clean.split(" - ");
  if (parts.length >= 2) return parts.slice(1).join(" - ").trim();
  return clean || "Faixa desconhecida";
}

export function shuffle<T>(items: T[]): T[] {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}
