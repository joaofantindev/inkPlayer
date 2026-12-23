import { Scroll, Text, View, signal } from "nsh";
import { Input } from "nsh/base";
import { store } from "../lib/store";
import { TrackRow } from "../components/TrackRow";
import { icons } from "../components/icons";
import { Card, ChunkyButton, IconButton, Screen, SectionTitle, theme } from "../components/ui";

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
    <Screen>
      <Scroll style={{ flex: 1 }}>
        <View style={{ paddingBottom: 190 }}>
          <View style={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 10 }}>
            <Text style={{ fontSize: 12, color: theme.green, fontWeight: "900", letterSpacing: 1 }}>BIBLIOTECA</Text>
            <Text style={{ fontSize: 34, fontWeight: "900", color: theme.text, marginTop: 6 }}>Sua coleção</Text>
            <Text style={{ fontSize: 13, color: theme.muted, marginTop: 6, fontWeight: "600" }}>Favoritos, recentes e playlists locais.</Text>
          </View>

          <View style={{ paddingHorizontal: 20, gap: 10 }}>
            <Card radius={22} padding={16}>
              <View class="flex-row items-center justify-between gap-3">
                <View style={{ flex: 1 }}>
                  <Text style={{ color: theme.text, fontSize: 16, fontWeight: "900" }}>Músicas locais</Text>
                  <Text style={{ fontSize: 12, color: theme.muted, lineHeight: 18, marginTop: 4, fontWeight: "600" }}>{store.scanStatus()}</Text>
                </View>
                <IconButton icon={icons.scan} tone="green" onPress={() => store.scanLocalLibrary()} size={48} />
              </View>
            </Card>
          </View>

          <View style={{ marginTop: 22 }}>
            <SectionTitle title="Favoritos" subtitle="Suas faixas curtidas" />
            <View style={{ paddingHorizontal: 8 }}>
              <If when={store.favoriteTracks().length > 0} else={<Text style={{ color: theme.muted, fontSize: 13, paddingHorizontal: 12, fontWeight: "600" }}>Você ainda não favoritou músicas.</Text>}>
                <Each of={store.favoriteTracks().slice(0, 5)}>
                  {(track, index) => <TrackRow track={track()} index={index()} onPress={() => store.playTrack(track(), store.favoriteTracks())} compact />}
                </Each>
              </If>
            </View>
          </View>

          <View style={{ marginTop: 24, paddingHorizontal: 20 }}>
            <Text style={{ fontSize: 22, fontWeight: "900", color: theme.text, marginBottom: 10 }}>Playlists</Text>
            <Card radius={20} padding={12} style={{ marginBottom: 12 }}>
              <View class="flex-row gap-2 items-center">
                <View style={{ flex: 1, backgroundColor: "#111514", borderWidth: 2, borderColor: "#313a36", borderRadius: 14, paddingHorizontal: 12 }}>
                  <Input
                    value={newName()}
                    onChange={({ value }) => newName.set(value)}
                    placeholder="Nova playlist"
                    style={{ color: theme.text, fontSize: 14, paddingVertical: 10 }}
                  />
                </View>
                <IconButton
                  icon={icons.add}
                  tone="green"
                  size={46}
                  onPress={() => { store.createPlaylist(newName()); newName.set(""); }}
                />
              </View>
            </Card>

            <If when={store.playlists().length > 0} else={<Text style={{ color: theme.muted, fontSize: 13, fontWeight: "600" }}>Crie uma playlist para organizar suas músicas.</Text>}>
              <View style={{ gap: 10 }}>
                <Each of={store.playlists()}>
                  {(pl) => (
                    <Card
                      onPress={() => selected.set(selected() === pl().id ? null : pl().id)}
                      active={selected() === pl().id}
                      radius={20}
                      padding={14}
                    >
                      <View class="flex-row items-center justify-between">
                        <View style={{ flex: 1 }}>
                          <Text style={{ color: theme.text, fontSize: 16, fontWeight: "900" }}>{pl().name}</Text>
                          <Text style={{ color: theme.muted, fontSize: 12, marginTop: 3, fontWeight: "700" }}>{pl().trackIds.length} faixas</Text>
                        </View>
                        <ChunkyButton label="EXCLUIR" tone="dark" small onPress={() => store.deletePlaylist(pl().id)} />
                      </View>

                      <If when={selected() === pl().id}>
                        <View style={{ marginTop: 12, gap: 8 }}>
                          <If when={playlistTracks().length > 0} else={<Text style={{ color: theme.muted, fontSize: 12, fontWeight: "600" }}>Playlist vazia. Adicione faixas abaixo.</Text>}>
                            <View style={{ marginHorizontal: -12 }}>
                              <Each of={playlistTracks()}>
                                {(track, index) => <TrackRow track={track()} index={index()} onPress={() => store.playTrack(track(), playlistTracks())} compact />}
                              </Each>
                            </View>
                          </If>
                          <Text style={{ color: theme.text, fontSize: 12, marginTop: 4, fontWeight: "900" }}>ADICIONAR DA BIBLIOTECA</Text>
                          <View style={{ gap: 8 }}>
                            <Each of={store.tracks().slice(0, 5)}>
                              {(track) => (
                                <View class="flex-row items-center justify-between" style={{ paddingVertical: 4 }}>
                                  <Text style={{ color: "#dce5e0", fontSize: 13, flex: 1, numberOfLines: 1, fontWeight: "700" }}>{track().title}</Text>
                                  <ChunkyButton label="ADD" tone="green" small onPress={() => store.addToPlaylist(pl().id, track().id)} />
                                </View>
                              )}
                            </Each>
                          </View>
                        </View>
                      </If>
                    </Card>
                  )}
                </Each>
              </View>
            </If>
          </View>

          <View style={{ marginTop: 24 }}>
            <SectionTitle title="Recentes" subtitle="Histórico de reprodução" />
            <View style={{ paddingHorizontal: 8 }}>
              <If when={store.recentTracks().length > 0} else={<Text style={{ color: theme.muted, fontSize: 13, paddingHorizontal: 12, fontWeight: "600" }}>Sem histórico ainda.</Text>}>
                <Each of={store.recentTracks().slice(0, 6)}>
                  {(track, index) => <TrackRow track={track()} index={index()} onPress={() => store.playTrack(track(), store.recentTracks())} compact />}
                </Each>
              </If>
            </View>
          </View>
        </View>
      </Scroll>
    </Screen>
  );
}
