import { AudioPlayer, computed, effect, signal, Storage } from "nsh";
import type { Playlist, RepeatMode, Track } from "./types";
import { clamp, guessArtist, guessTitle, shuffle, titleFromPath } from "./format";

function createStorage(name: string) {
  try {
    const AnyStorage: any = Storage as any;
    if (typeof AnyStorage === "function") {
      // Some runtimes expose Storage as constructor, others as factory.
      try { return new AnyStorage(name); } catch { return AnyStorage(name); }
    }
    if (AnyStorage && typeof AnyStorage.open === "function") return AnyStorage.open(name);
  } catch {}
  // Fallback (web/local dev): in-memory/no-op storage.
  const mem = new Map<string, string>();
  return {
    get(key: string) { return mem.has(key) ? (mem.get(key) as string) : null; },
    set(key: string, value: string) { mem.set(key, value); },
    remove(key: string) { mem.delete(key); },
  } as { get(key: string): string | null; set(key: string, value: string): void; remove?(key: string): void };
}

const storage = createStorage("inkplayer");
const PLAYLISTS_KEY = "playlists";
const FAVORITES_KEY = "favorites";
const RECENTS_KEY = "recents";
const LYRICS_KEY = "lyrics";
const EQ_KEY = "eq";

// Demo tracks (royalty-free sample URLs) so the app is usable before device media scanning is wired.
const DEMO_TRACKS: Track[] = [
  {
    id: "demo-1",
    title: "Night Drive",
    artist: "Ink Demo",
    album: "Ink Sessions",
    uri: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    source: "demo",
  },
  {
    id: "demo-2",
    title: "Neon Pulse",
    artist: "Ink Demo",
    album: "Ink Sessions",
    uri: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    source: "demo",
  },
  {
    id: "demo-3",
    title: "Soft Echo",
    artist: "Ink Demo",
    album: "Ink Sessions",
    uri: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    source: "demo",
  },
];

function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = storage.get(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function saveJSON(key: string, value: unknown) {
  try {
    storage.set(key, JSON.stringify(value));
  } catch {
    // ignore persistence errors in constrained environments
  }
}

function uid(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

const MUSIC_PATH_KEY = "music_path";
export const DEFAULT_MUSIC_PATH = "/storage/emulated/0/snaptube/download/Snaptube Audio";

class PlayerStore {
  tracks = signal<Track[]>(DEMO_TRACKS);
  queue = signal<Track[]>(DEMO_TRACKS);
  currentIndex = signal(0);
  playing = signal(false);
  currentTime = signal(0);
  duration = signal(0);
  shuffleOn = signal(false);
  repeat = signal<RepeatMode>("off");
  volume = signal(1);
  rate = signal(1);
  search = signal("");
  playlists = signal<Playlist[]>(loadJSON<Playlist[]>(PLAYLISTS_KEY, []));
  favorites = signal<string[]>(loadJSON<string[]>(FAVORITES_KEY, []));
  recents = signal<string[]>(loadJSON<string[]>(RECENTS_KEY, []));
  musicPath = signal<string>(loadJSON<string>(MUSIC_PATH_KEY, DEFAULT_MUSIC_PATH));
  scanStatus = signal<string>(`Pasta padrão: ${loadJSON<string>(MUSIC_PATH_KEY, DEFAULT_MUSIC_PATH)}. Toque em "Escanear" para mapear músicas.`);
  lyricsMap = signal<Record<string, string>>(loadJSON<Record<string,string>>(LYRICS_KEY, {}));
  eq = signal<{ bass: number; mid: number; treble: number; preset: string }>(loadJSON(EQ_KEY, { bass: 50, mid: 50, treble: 50, preset: "Flat" }));

  private player: AudioPlayer | null = null;
  private playerUri: string | null = null;
  private unsubs: Array<() => void> = [];

  current = computed(() => this.queue()[this.currentIndex()] ?? null);

  filteredTracks = computed(() => {
    const q = this.search().trim().toLowerCase();
    const items = this.tracks();
    if (!q) return items;
    return items.filter((t) =>
      t.title.toLowerCase().includes(q) ||
      t.artist.toLowerCase().includes(q) ||
      t.album.toLowerCase().includes(q)
    );
  });

  favoriteTracks = computed(() => {
    const fav = new Set(this.favorites());
    return this.tracks().filter((t) => fav.has(t.id));
  });

  recentTracks = computed(() => {
    const map = new Map(this.tracks().map((t) => [t.id, t]));
    return this.recents().map((id) => map.get(id)).filter((t): t is Track => !!t);
  });

  constructor() {
    // keep persisted bits in sync
    effect(() => saveJSON(PLAYLISTS_KEY, this.playlists()));
    effect(() => saveJSON(FAVORITES_KEY, this.favorites()));
    effect(() => saveJSON(RECENTS_KEY, this.recents()));
    effect(() => saveJSON(MUSIC_PATH_KEY, this.musicPath()));
    effect(() => saveJSON(LYRICS_KEY, this.lyricsMap()));
    effect(() => saveJSON(EQ_KEY, this.eq()));
  }

  private disposePlayer() {
    for (const u of this.unsubs) u();
    this.unsubs = [];
    if (this.player) {
      try { this.player.pause(); } catch {}
      try { (this.player as any).dispose?.(); } catch {}
    }
    this.player = null;
    this.playerUri = null;
  }

  private ensurePlayer(track: Track) {
    if (this.player && this.playerUri === track.uri) return this.player;
    this.disposePlayer();
    const p = new AudioPlayer(track.uri, { volume: this.volume(), rate: this.rate() });
    this.player = p;
    this.playerUri = track.uri;
    this.currentTime.set(0);
    this.duration.set(track.duration ?? 0);

    this.unsubs.push(p.on("load", ({ duration }) => {
      if (Number.isFinite(duration) && duration > 0) this.duration.set(duration);
    }));
    this.unsubs.push(p.on("progress", ({ currentTime, duration }) => {
      this.currentTime.set(currentTime);
      if (Number.isFinite(duration) && duration > 0) this.duration.set(duration);
    }));
    this.unsubs.push(p.on("end", () => this.handleEnd()));
    this.unsubs.push(p.on("error", ({ message }) => {
      this.playing.set(false);
      this.scanStatus.set(`Erro ao reproduzir: ${message}`);
    }));
    return p;
  }

  private markRecent(track: Track) {
    const next = [track.id, ...this.recents().filter((id) => id !== track.id)].slice(0, 30);
    this.recents.set(next);
  }

  async playTrack(track: Track, context?: Track[]) {
    const list = context && context.length ? context.slice() : this.tracks();
    let queue = list;
    let index = queue.findIndex((t) => t.id === track.id);
    if (index < 0) {
      queue = [track, ...queue];
      index = 0;
    }
    if (this.shuffleOn()) {
      const rest = queue.filter((_, i) => i !== index);
      queue = [queue[index], ...shuffle(rest)];
      index = 0;
    }
    this.queue.set(queue);
    this.currentIndex.set(index);
    await this.playCurrent();
  }

  async playCurrent() {
    const track = this.current();
    if (!track) return;
    const p = this.ensurePlayer(track);
    try {
      p.volume = this.volume();
      p.rate = this.rate();
      await p.play();
      this.playing.set(true);
      this.markRecent(track);
    } catch (e: any) {
      this.playing.set(false);
      this.scanStatus.set(`Não foi possível tocar: ${e?.message ?? String(e)}`);
    }
  }

  async togglePlay() {
    const track = this.current();
    if (!track) return;
    const p = this.ensurePlayer(track);
    if (this.playing()) {
      p.pause();
      this.playing.set(false);
    } else {
      try {
        await p.play();
        this.playing.set(true);
        this.markRecent(track);
      } catch (e: any) {
        this.scanStatus.set(`Não foi possível tocar: ${e?.message ?? String(e)}`);
      }
    }
  }

  seek(seconds: number) {
    const track = this.current();
    if (!track) return;
    const p = this.ensurePlayer(track);
    const dur = this.duration() || seconds;
    const target = clamp(seconds, 0, Math.max(dur, 0));
    p.seek(target);
    this.currentTime.set(target);
  }

  async next(auto = false) {
    const q = this.queue();
    if (!q.length) return;
    const mode = this.repeat();
    if (auto && mode === "one") {
      this.seek(0);
      await this.playCurrent();
      return;
    }
    let idx = this.currentIndex() + 1;
    if (idx >= q.length) {
      if (mode === "all" || !auto) idx = 0;
      else {
        this.playing.set(false);
        return;
      }
    }
    this.currentIndex.set(idx);
    await this.playCurrent();
  }

  async prev() {
    if (this.currentTime() > 3) {
      this.seek(0);
      return;
    }
    const q = this.queue();
    if (!q.length) return;
    let idx = this.currentIndex() - 1;
    if (idx < 0) idx = q.length - 1;
    this.currentIndex.set(idx);
    await this.playCurrent();
  }

  private async handleEnd() {
    if (this.repeat() === "one") {
      this.seek(0);
      await this.playCurrent();
      return;
    }
    await this.next(true);
  }

  toggleShuffle() {
    const next = !this.shuffleOn();
    this.shuffleOn.set(next);
    const current = this.current();
    const base = this.tracks();
    if (!current) {
      this.queue.set(next ? shuffle(base) : base.slice());
      this.currentIndex.set(0);
      return;
    }
    if (next) {
      const rest = base.filter((t) => t.id !== current.id);
      this.queue.set([current, ...shuffle(rest)]);
      this.currentIndex.set(0);
    } else {
      const q = base.slice();
      const idx = Math.max(0, q.findIndex((t) => t.id === current.id));
      this.queue.set(q);
      this.currentIndex.set(idx);
    }
  }

  cycleRepeat() {
    const order: RepeatMode[] = ["off", "all", "one"];
    const i = order.indexOf(this.repeat());
    this.repeat.set(order[(i + 1) % order.length]);
  }

  setVolume(v: number) {
    const next = clamp(v, 0, 1);
    this.volume.set(next);
    if (this.player) this.player.volume = next;
  }

  setRate(r: number) {
    const steps = [0.5, 0.75, 1, 1.25, 1.5, 2];
    const next = steps.includes(r) ? r : 1;
    this.rate.set(next);
    if (this.player) this.player.rate = next;
  }

  cycleRate() {
    const steps = [0.75, 1, 1.25, 1.5, 2];
    const i = steps.indexOf(this.rate());
    const next = steps[(i + 1) % steps.length] ?? 1;
    this.setRate(next);
  }

  getLyrics(trackId: string) {
    return this.lyricsMap()[trackId] ?? "";
  }

  setLyrics(trackId: string, text: string) {
    this.lyricsMap.set({ ...this.lyricsMap(), [trackId]: text });
  }

  setEq(part: "bass" | "mid" | "treble", value: number) {
    const v = Math.max(0, Math.min(100, Math.round(value)));
    this.eq.set({ ...this.eq(), [part]: v, preset: "Custom" });
  }

  applyEqPreset(preset: string) {
    const presets: Record<string, { bass: number; mid: number; treble: number }> = {
      Flat: { bass: 50, mid: 50, treble: 50 },
      Bass: { bass: 80, mid: 50, treble: 45 },
      Pop: { bass: 60, mid: 55, treble: 70 },
      Rock: { bass: 75, mid: 45, treble: 70 },
      Vocal: { bass: 40, mid: 70, treble: 60 },
    };
    const p = presets[preset] ?? presets.Flat;
    this.eq.set({ ...p, preset });
  }

  toggleFavorite(trackId: string) {
    const fav = new Set(this.favorites());
    if (fav.has(trackId)) fav.delete(trackId);
    else fav.add(trackId);
    this.favorites.set([...fav]);
  }

  isFavorite(trackId: string) {
    return this.favorites().includes(trackId);
  }

  createPlaylist(name: string) {
    const trimmed = name.trim();
    if (!trimmed) return;
    this.playlists.set([{ id: uid("pl"), name: trimmed, trackIds: [], createdAt: Date.now() }, ...this.playlists()]);
  }

  addToPlaylist(playlistId: string, trackId: string) {
    this.playlists.set(this.playlists().map((p) => {
      if (p.id !== playlistId) return p;
      if (p.trackIds.includes(trackId)) return p;
      return { ...p, trackIds: [...p.trackIds, trackId] };
    }));
  }

  removeFromPlaylist(playlistId: string, trackId: string) {
    this.playlists.set(this.playlists().map((p) => (
      p.id === playlistId ? { ...p, trackIds: p.trackIds.filter((id) => id !== trackId) } : p
    )));
  }

  deletePlaylist(playlistId: string) {
    this.playlists.set(this.playlists().filter((p) => p.id !== playlistId));
  }

  setMusicPath(path: string) {
    const clean = path.trim();
    if (!clean) return;
    this.musicPath.set(clean);
    this.scanStatus.set(`Pasta selecionada: ${clean}`);
  }

  // Attempts native/device bridge first; falls back to manual import guidance.
  async scanLocalLibrary() {
    const path = this.musicPath().trim() || DEFAULT_MUSIC_PATH;
    this.musicPath.set(path);
    this.scanStatus.set(`Escaneando: ${path} ...`);
    try {
      const g: any = globalThis as any;
      const bridge = g.InkPlayer?.scanMusic || g.__inkplayerScanMusic || g.nsh?.media?.scanMusic;
      if (typeof bridge === "function") {
        const result = await bridge(path);
        const items: any[] = Array.isArray(result) ? result : (result?.tracks ?? result?.files ?? []);
        const tracks: Track[] = items.map((it: any, i: number) => {
          if (typeof it === "string") {
            const base = titleFromPath(it);
            return { id: uid("local"), title: guessTitle(base), artist: guessArtist(base), album: "Snaptube Audio", uri: it.startsWith("file:") ? it : `file://${it}`, source: "local" as const };
          }
          const uri = String(it.uri || it.path || it.url || "");
          const base = it.title || titleFromPath(uri || `faixa-${i+1}`);
          return {
            id: String(it.id || uid("local")),
            title: it.title || guessTitle(base),
            artist: it.artist || guessArtist(base) || "Artista desconhecido",
            album: it.album || "Snaptube Audio",
            duration: typeof it.duration === "number" ? it.duration : undefined,
            uri: uri.startsWith("file:") || uri.startsWith("http") ? uri : `file://${uri}`,
            source: "local" as const,
          };
        }).filter((t: Track) => !!t.uri && t.uri !== "file://");
        if (tracks.length) {
          this.setTracks(tracks);
          this.scanStatus.set(`${tracks.length} músicas encontradas em ${path}`);
          return;
        }
        this.scanStatus.set(`Nenhuma música encontrada em ${path}. Verifique a permissão de armazenamento.`);
        return;
      }
    } catch (e: any) {
      this.scanStatus.set(`Falha ao escanear: ${e?.message ?? String(e)}`);
      return;
    }
    this.scanStatus.set(`Pasta configurada: ${path}. A leitura automática depende da ponte nativa do Android. Você pode colar caminhos/arquivos manualmente em "Importar caminhos".`);
  }

  // Allows future native integration to inject real tracks.
  setTracks(tracks: Track[]) {
    const clean = tracks.filter((t) => t.uri);
    if (!clean.length) return;
    this.tracks.set(clean);
    this.queue.set(clean.slice());
    this.currentIndex.set(0);
    this.scanStatus.set(`${clean.length} faixas carregadas.`);
  }

  importFromPaths(paths: string[]) {
    const cleaned = paths.map((p) => p.trim()).filter(Boolean);
    const tracks: Track[] = cleaned.map((p) => {
      const base = titleFromPath(p);
      const uri = p.startsWith("file:") || p.startsWith("http") || p.startsWith("content:") ? p : `file://${p}`;
      return {
        id: uid("local"),
        title: guessTitle(base),
        artist: guessArtist(base),
        album: "Snaptube Audio",
        uri,
        source: "local" as const,
      };
    });
    if (!tracks.length) {
      this.scanStatus.set("Nenhum caminho válido informado.");
      return;
    }
    this.setTracks([...tracks, ...this.tracks().filter((t) => t.source === "demo")]);
    this.scanStatus.set(`${tracks.length} faixas importadas manualmente.`);
  }
}

export const store = new PlayerStore();
