import { Scroll, Text, View, signal } from "nsh";
import { Input } from "nsh/base";
import { store } from "../lib/store";
import { TrackRow } from "../components/TrackRow";
import { icons } from "../components/icons";
import { GellyCard, IconBubble, Screen, SectionTitle, theme } from "../components/ui";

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
        <View style={{ paddingBottom: 180 }}>
          <View style={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 10 }}>
            <Text style={{ fontSize: 12, color: theme.green, fontWeight: "800", letterSpacing: 1 }}>BIBLIOTECA</Text>
            <Text style={{ fontSize: 32, fontWeight: "800", color: theme.text, marginTop: 6 }}>Sua coleção</Text>
            <Text style={{ fontSize: 13, color: theme.muted, marginTop: 6 }}>Favoritos, recentes e playlists locais.</Text>
          </View>

          <View style={{ paddingHorizontal: 20, gap: 10 }}>
            <GellyCard radius={22} padding={14}>
              <View class="flex-row items-center justify-between gap-3">
                <View style={{ flex: 1 }}>
                  <Text style={{ color: theme.text, fontSize: 15, fontWeight: "800" }}>Músicas locais</Text>
                  <Text style={{ fontSize: 12, color: theme.muted, lineHeight: 17, marginTop: 4 }}>{store.scanStatus()}</Text>
                </View>
                <IconBubble icon={icons.scan} active onPress={() => store.scanLocalLibrary()} size={46} />
              </View>
            </GellyCard>
          </View>

          <View style={{ marginTop: 22 }}>
            <SectionTitle title="Favoritos" subtitle="Suas faixas curtidas" />
            <View style={{ paddingHorizontal: 8 }}>
              <If when={store.favoriteTracks().length > 0} else={<Text style={{ color: theme.muted, fontSize: 13, paddingHorizontal: 12 }}>Você ainda não favoritou músicas.</Text>}>
                <Each of={store.favoriteTracks().slice(0, 5)}>
                  {(track, index) => <TrackRow track={track()} index={index()} onPress={() => store.playTrack(track(), store.favoriteTracks())} compact />}
                </Each>
              </If>
            </View>
          </View>

          <View style={{ marginTop: 24, paddingHorizontal: 20 }}>
            <Text style={{ fontSize: 20, fontWeight: "800", color: theme.text, marginBottom: 10 }}>Playlists</Text>
            <GellyCard radius={22} padding={12} style={{ marginBottom: 12 }}>
              <View class="flex-row gap-2 items-center">
                <View style={{ flex: 1, backgroundColor: "#101513", borderWidth: 1, borderColor: "#2c3732", borderRadius: 14, paddingHorizontal: 12 }}>
                  <Input
                    value={newName()}
                    onChange={({ value }) => newName.set(value)}
                    placeholder="Nova playlist"
                    style={{ color: theme.text, fontSize: 14, paddingVertical: 10 }}
                  />
                </View>
                <IconBubble
                  icon={icons.add}
                  active
                  size={44}
                  onPress={() => { store.createPlaylist(newName()); newName.set(""); }}
                />
              </View>
            </GellyCard>

            <If when={store.playlists().length > 0} else={<Text style={{ color: theme.muted, fontSize: 13 }}>Crie uma playlist para organizar suas músicas.</Text>}>
              <View style={{ gap: 10 }}>
                <Each of={store.playlists()}>
                  {(pl) => (
                    <GellyCard
                      onPress={() => selected.set(selected() === pl().id ? null : pl().id)}
                      active={selected() === pl().id}
                      radius={20}
                      padding={14}
                    >
                      <View class="flex-row items-center justify-between">
                        <View style={{ flex: 1 }}>
                          <Text style={{ color: theme.text, fontSize: 15, fontWeight: "800" }}>{pl().name}</Text>
                          <Text style={{ color: theme.muted, fontSize: 12, marginTop: 3 }}>{pl().trackIds.length} faixas</Text>
                        </View>
                        <View onPress={() => store.deletePlaylist(pl().id)} class="active:opacity-70" style={{ paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999, backgroundColor: "#251619", borderWidth: 1, borderColor: "#5a2d36" }}>
                          <Text style={{ color: "#ff9aaa", fontSize: 11, fontWeight: "700" }}>Excluir</Text>
                        </View>
                      </View>

                      <If when={selected() === pl().id}>
                        <View style={{ marginTop: 12, gap: 8 }}>
                          <If when={playlistTracks().length > 0} else={<Text style={{ color: theme.muted, fontSize: 12 }}>Playlist vazia. Adicione faixas abaixo.</Text>}>
                            <View style={{ marginHorizontal: -12 }}>
                              <Each of={playlistTracks()}>
                                {(track, index) => <TrackRow track={track()} index={index()} onPress={() => store.playTrack(track(), playlistTracks())} compact />}
                              </Each>
                            </View>
                          </If>
                          <Text style={{ color: "#cfe8d7", fontSize: 12, marginTop: 4, fontWeight: "700" }}>Adicionar da biblioteca</Text>
                          <View style={{ gap: 6 }}>
                            <Each of={store.tracks().slice(0, 5)}>
                              {(track) => (
                                <View class="flex-row items-center justify-between" style={{ paddingVertical: 8, paddingHorizontal: 4 }}>
                                  <Text style={{ color: "#dce5e0", fontSize: 13, flex: 1, numberOfLines: 1 }}>{track().title}</Text>
                                  <View onPress={() => store.addToPlaylist(pl().id, track().id)} class="active:opacity-70" style={{ paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999, backgroundColor: "#18241d", borderWidth: 1, borderColor: "#355242" }}>
                                    <Text style={{ color: theme.green, fontSize: 11, fontWeight: "800" }}>Adicionar</Text>
                                  </View>
                                </View>
                              )}
                            </Each>
                          </View>
                        </View>
                      </If>
                    </GellyCard>
                  )}
                </Each>
              </View>
            </If>
          </View>

          <View style={{ marginTop: 24 }}>
            <SectionTitle title="Recentes" subtitle="Histórico de reprodução" />
            <View style={{ paddingHorizontal: 8 }}>
              <If when={store.recentTracks().length > 0} else={<Text style={{ color: theme.muted, fontSize: 13, paddingHorizontal: 12 }}>Sem histórico ainda.</Text>}>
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
