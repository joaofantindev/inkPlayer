import { Scroll, Text, View, signal } from "nsh";
import { Input } from "nsh/base";
import { store } from "../lib/store";
import { TrackRow } from "../components/TrackRow";
import { icons } from "../components/icons";

export function LibraryScreen() {
  const newName = signal("");
  const selected = signal<string | null>(null);

  const selectedPlaylist = () => store.playlists().find((p) => p.id === selected()) ?? null;
  const playlistTracks = () => {
    const pl = selectedPlaylist();
    if (!pl) return [];
    const map = new Map(store.tracks().map((t) => [t.id, t]));
    return pl.trackIds.map((id) => map.get(id)).filter((t): t is NonNullable<typeof t> => !!t);
  };

  return (
    <Scroll style={{ flex: 1 }}>
      <View style={{ paddingBottom: 170 }}>
      <View style={{ paddingHorizontal: 20, paddingTop: 18, paddingBottom: 10 }}>
        <Text style={{ fontSize: 28, fontWeight: "800", color: "#f5f3ff" }}>Sua biblioteca</Text>
        <Text style={{ fontSize: 13, color: "#8f88a3", marginTop: 4 }}>Favoritos, recentes e playlists locais.</Text>
      </View>

      <View style={{ paddingHorizontal: 20, gap: 10 }}>
        <View
          onPress={() => store.scanLocalLibrary()}
          class="flex-row items-center justify-center gap-2 active:opacity-80"
          style={{ backgroundColor: "#211a35", borderWidth: 1, borderColor: "#3b2f5e", borderRadius: 14, paddingVertical: 12 }}
        >
          <Text style={{ color: "#c4b5fd", fontSize: 14 }}>{icons.scan}</Text>
          <Text style={{ color: "#e9ddff", fontSize: 14, fontWeight: "700" }}>Escanear músicas locais</Text>
        </View>
        <Text style={{ fontSize: 12, color: "#8f88a3", lineHeight: 17 }}>{store.scanStatus()}</Text>
      </View>

      <View style={{ paddingHorizontal: 20, marginTop: 20 }}>
        <Text style={{ fontSize: 18, fontWeight: "800", color: "#f5f3ff", marginBottom: 10 }}>Favoritos</Text>
        <If when={store.favoriteTracks().length > 0} else={<Text style={{ color: "#8f88a3", fontSize: 13 }}>Você ainda não favoritou músicas.</Text>}>
          <View style={{ marginHorizontal: -12 }}>
            <Each of={store.favoriteTracks().slice(0, 5)}>
              {(track, index) => <TrackRow track={track()} index={index()} onPress={() => store.playTrack(track(), store.favoriteTracks())} compact />}
            </Each>
          </View>
        </If>
      </View>

      <View style={{ paddingHorizontal: 20, marginTop: 24 }}>
        <Text style={{ fontSize: 18, fontWeight: "800", color: "#f5f3ff", marginBottom: 10 }}>Playlists</Text>
        <View class="flex-row gap-2 items-center" style={{ marginBottom: 12 }}>
          <View style={{ flex: 1, backgroundColor: "#171421", borderWidth: 1, borderColor: "#2b2638", borderRadius: 12, paddingHorizontal: 12 }}>
            <Input
              value={newName()}
              onChange={({ value }) => newName.set(value)}
              placeholder="Nova playlist"
              style={{ color: "#f5f3ff", fontSize: 14, paddingVertical: 10 }}
            />
          </View>
          <View
            onPress={() => { store.createPlaylist(newName()); newName.set(""); }}
            class="items-center justify-center rounded-xl active:opacity-80"
            style={{ width: 44, height: 44, backgroundColor: "#a78bfa" }}
          >
            <Text style={{ color: "#160f29", fontSize: 22, fontWeight: "700" }}>{icons.add}</Text>
          </View>
        </View>

        <If when={store.playlists().length > 0} else={<Text style={{ color: "#8f88a3", fontSize: 13 }}>Crie uma playlist para organizar suas músicas.</Text>}>
          <View style={{ gap: 8 }}>
            <Each of={store.playlists()}>
              {(pl) => (
                <View
                  onPress={() => selected.set(selected() === pl().id ? null : pl().id)}
                  class="active:opacity-80"
                  style={{ padding: 14, borderRadius: 16, backgroundColor: selected() === pl().id ? "#231b38" : "#171421", borderWidth: 1, borderColor: selected() === pl().id ? "#4b3d73" : "#2b2638" }}
                >
                  <View class="flex-row items-center justify-between">
                    <View>
                      <Text style={{ color: "#f5f3ff", fontSize: 15, fontWeight: "700" }}>{pl().name}</Text>
                      <Text style={{ color: "#8f88a3", fontSize: 12, marginTop: 3 }}>{pl().trackIds.length} faixas</Text>
                    </View>
                    <Text onPress={() => store.deletePlaylist(pl().id)} style={{ color: "#fb7185", fontSize: 12, padding: 6 }}>Excluir</Text>
                  </View>

                  <If when={selected() === pl().id}>
                    <View style={{ marginTop: 10, gap: 8 }}>
                      <If when={playlistTracks().length > 0} else={<Text style={{ color: "#8f88a3", fontSize: 12 }}>Playlist vazia. Abra uma faixa e use Favoritos/Playlists (MVP: adição rápida abaixo).</Text>}>
                        <View style={{ marginHorizontal: -12 }}>
                          <Each of={playlistTracks()}>
                            {(track, index) => <TrackRow track={track()} index={index()} onPress={() => store.playTrack(track(), playlistTracks())} compact />}
                          </Each>
                        </View>
                      </If>
                      <Text style={{ color: "#a79fba", fontSize: 12, marginTop: 4 }}>Adicionar da biblioteca:</Text>
                      <View style={{ marginHorizontal: -12 }}>
                        <Each of={store.tracks().slice(0, 5)}>
                          {(track) => (
                            <View class="flex-row items-center justify-between px-4 py-2">
                              <Text style={{ color: "#d8d2ea", fontSize: 13, flex: 1, numberOfLines: 1 }}>{track().title}</Text>
                              <Text onPress={() => store.addToPlaylist(pl().id, track().id)} style={{ color: "#c4b5fd", fontSize: 12, fontWeight: "700", padding: 6 }}>Adicionar</Text>
                            </View>
                          )}
                        </Each>
                      </View>
                    </View>
                  </If>
                </View>
              )}
            </Each>
          </View>
        </If>
      </View>

      <View style={{ paddingHorizontal: 20, marginTop: 24 }}>
        <Text style={{ fontSize: 18, fontWeight: "800", color: "#f5f3ff", marginBottom: 10 }}>Recentes</Text>
        <If when={store.recentTracks().length > 0} else={<Text style={{ color: "#8f88a3", fontSize: 13 }}>Sem histórico ainda.</Text>}>
          <View style={{ marginHorizontal: -12 }}>
            <Each of={store.recentTracks().slice(0, 6)}>
              {(track, index) => <TrackRow track={track()} index={index()} onPress={() => store.playTrack(track(), store.recentTracks())} compact />}
            </Each>
          </View>
        </If>
      </View>
      </View>
    </Scroll>
  );
}
