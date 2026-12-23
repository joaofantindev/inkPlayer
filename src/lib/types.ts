export type Track = {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration?: number;
  uri: string;
  source: "local" | "demo";
  artwork?: string;
};

export type Playlist = {
  id: string;
  name: string;
  trackIds: string[];
  createdAt: number;
};

export type RepeatMode = "off" | "all" | "one";
