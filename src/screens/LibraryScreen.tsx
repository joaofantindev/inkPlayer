import { Scroll, Text, View, signal } from "nsh";
import { Input } from "nsh/base";
import { store, DEFAULT_MUSIC_PATH } from "../lib/store";
import { TrackRow } from "../components/TrackRow";
import { icons } from "../components/icons";
import { Card, ChunkyButton, IconButton, Screen, SectionTitle, theme } from "../components/ui";

export function LibraryScreen() {
  const newName = signal("");
  const selected = signal<string | null>(null);
  const showPath = signal(false);
  const pathDraft = signal(store.musicPath());
  const importDraft = signal("");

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
        <View style={{ paddingBottom: 210 }}>
          <View style={{ paddingHorizontal: 20, paddingTop: 24, paddingBottom: 14 }}>
            <Text style={{ fontSize: 12, color: theme.green, fontWeight: "900", letterSpacing: 1 }}>BIBLIOTECA</Text>
            <Text style={{ fontSize: 36, fontWeight: "900", color: theme.text, marginTop: 8 }}>Sua coleção</Text>
            <Text style={{ fontSize: 14, color: theme.muted, marginTop: 8, fontWeight: "600", lineHeight: 20 }}>Favoritos, recentes e playlists locais.</Text>
          </View>

          <View style={{ paddingHorizontal: 20, gap: 14 }}>
            <Card radius={22} padding={18}>
              <View style={{ gap: 14 }}>
                <View class="flex-row items-start justify-between gap-3">
                  <View style={{ flex: 1 }}>
                    <Text style={{ color: theme.text, fontSize: 17, fontWeight: "900" }}>Músicas locais</Text>
                    <Text style={{ fontSize: 12, color: theme.muted, lineHeight: 19, marginTop: 6, fontWeight: "600" }}>{store.scanStatus()}</Text>
                  </View>
                  <IconButton icon={icons.scan} tone="green" onPress={() => store.scanLocalLibrary()} size={50} />
                </View>

                <View style={{ backgroundColor: "#111514", borderWidth: 2, borderColor: "#313a36", borderRadius: 14, padding: 14, gap: 6 }}>
                  <Text style={{ color: "#b9c6bf", fontSize: 11, fontWeight: "900", letterSpacing: 0.6 }}>PASTA PADRÃO</Text>
                  <Text style={{ color: theme.text, fontSize: 13, lineHeight: 19, fontWeight: "700" }}>{store.musicPath()}</Text>
                </View>

                <View class="flex-row gap-3 flex-wrap">
                  <ChunkyButton
                    label="BUSCAR CAMINHO"
                    icon={icons.search}
                    tone="white"
                    small
                    onPress={() => { pathDraft.set(store.musicPath()); showPath.set(!showPath()); }}
                  />
                  <ChunkyButton
                    label="USAR PADRÃO"
                    tone="dark"
                    small
                    onPress={() => { store.setMusicPath(DEFAULT_MUSIC_PATH); pathDraft.set(DEFAULT_MUSIC_PATH); }}
                  />
                </View>

                <If when={showPath()}>
                  <View style={{ gap: 12, marginTop: 4 }}>
                    <Text style={{ color: theme.muted, fontSize: 12, lineHeight: 18, fontWeight: "600" }}>
                      Caminho padrão (SnapTube): {DEFAULT_MUSIC_PATH}
                    </Text>
                    <View style={{ backgroundColor: "#111514", borderWidth: 2, borderColor: "#313a36", borderRadius: 14, paddingHorizontal: 12 }}>
                      <Input
                        value={pathDraft()}
                        onChange={({ value }) => pathDraft.set(value)}
                        placeholder="/storage/emulated/0/snaptube/download/Snaptube Audio"
                        style={{ color: theme.text, fontSize: 13, paddingVertical: 12 }}
                      />
                    </View>
                    <View class="flex-row gap-3 flex-wrap">
                      <ChunkyButton label="SALVAR CAMINHO" tone="green" small onPress={() => { store.setMusicPath(pathDraft()); showPath.set(false); }} />
                      <ChunkyButton
                        label="IMPORTAR CAMINHOS"
                        tone="dark"
                        small
                        onPress={() => {
                          const lines = importDraft().split(/\n|,/).map((s) => s.trim()).filter(Boolean);
                          if (lines.length) { store.importFromPaths(lines); importDraft.set(""); }
                        }}
                      />
                    </View>
                    <View style={{ backgroundColor: "#111514", borderWidth: 2, borderColor: "#313a36", borderRadius: 14, paddingHorizontal: 12, paddingVertical: 6 }}>
                      <Input
                        multiline
                        value={importDraft()}
                        onChange={({ value }) => importDraft.set(value)}
                        placeholder={"Cole caminhos de arquivos (1 por linha) para importar manualmente\nEx: /storage/emulated/0/snaptube/download/Snaptube Audio/musica.mp3"}
                        style={{ color: theme.text, fontSize: 12, paddingVertical: 10, minHeight: 84 }}
                      />
                    </View>
                  </View>
                </If>
              </View>
            </Card>
          </View>

          <View style={{ marginTop: 30 }}>
            <SectionTitle title="Favoritos" subtitle="Suas faixas curtidas" />
            <View style={{ paddingHorizontal: 12, gap: 4 }}>
              <If when={store.favoriteTracks().length > 0} else={<Text style={{ color: theme.muted, fontSize: 13, paddingHorizontal: 8, paddingVertical: 8, fontWeight: "600" }}>Você ainda não favoritou músicas.</Text>}>
                <Each of={store.favoriteTracks().slice(0, 5)}>
                  {(track, index) => <TrackRow track={track()} index={index()} onPress={() => store.playTrack(track(), store.favoriteTracks())} compact />}
                </Each>
              </If>
            </View>
          </View>

          <View style={{ marginTop: 30, paddingHorizontal: 20 }}>
            <Text style={{ fontSize: 24, fontWeight: "900", color: theme.text, marginBottom: 14 }}>Playlists</Text>
            <Card radius={20} padding={16} style={{ marginBottom: 16 }}>
              <View class="flex-row gap-3 items-center">
                <View style={{ flex: 1, backgroundColor: "#111514", borderWidth: 2, borderColor: "#313a36", borderRadius: 14, paddingHorizontal: 12 }}>
                  <Input
                    value={newName()}
                    onChange={({ value }) => newName.set(value)}
                    placeholder="Nova playlist"
                    style={{ color: theme.text, fontSize: 14, paddingVertical: 12 }}
                  />
                </View>
                <IconButton
                  icon={icons.add}
                  tone="green"
                  size={48}
                  onPress={() => { store.createPlaylist(newName()); newName.set(""); }}
                />
              </View>
            </Card>

            <If when={store.playlists().length > 0} else={<Text style={{ color: theme.muted, fontSize: 13, fontWeight: "600", paddingVertical: 8 }}>Crie uma playlist para organizar suas músicas.</Text>}>
              <View style={{ gap: 14 }}>
                <Each of={store.playlists()}>
                  {(pl) => (
                    <Card
                      onPress={() => selected.set(selected() === pl().id ? null : pl().id)}
                      active={selected() === pl().id}
                      radius={20}
                      padding={16}
                    >
                      <View class="flex-row items-center justify-between gap-3">
                        <View style={{ flex: 1 }}>
                          <Text style={{ color: theme.text, fontSize: 17, fontWeight: "900" }}>{pl().name}</Text>
                          <Text style={{ color: theme.muted, fontSize: 12, marginTop: 5, fontWeight: "700" }}>{pl().trackIds.length} faixas</Text>
                        </View>
                        <ChunkyButton label="EXCLUIR" tone="dark" small onPress={() => store.deletePlaylist(pl().id)} />
                      </View>

                      <If when={selected() === pl().id}>
                        <View style={{ marginTop: 16, gap: 12 }}>
                          <If when={playlistTracks().length > 0} else={<Text style={{ color: theme.muted, fontSize: 12, fontWeight: "600" }}>Playlist vazia. Adicione faixas abaixo.</Text>}>
                            <View style={{ marginHorizontal: -8, gap: 4 }}>
                              <Each of={playlistTracks()}>
                                {(track, index) => <TrackRow track={track()} index={index()} onPress={() => store.playTrack(track(), playlistTracks())} compact />}
                              </Each>
                            </View>
                          </If>
                          <Text style={{ color: theme.text, fontSize: 12, marginTop: 6, fontWeight: "900" }}>ADICIONAR DA BIBLIOTECA</Text>
                          <View style={{ gap: 10 }}>
                            <Each of={store.tracks().slice(0, 5)}>
                              {(track) => (
                                <View class="flex-row items-center justify-between" style={{ paddingVertical: 6, gap: 10 }}>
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

          <View style={{ marginTop: 30 }}>
            <SectionTitle title="Recentes" subtitle="Histórico de reprodução" />
            <View style={{ paddingHorizontal: 12, gap: 4 }}>
              <If when={store.recentTracks().length > 0} else={<Text style={{ color: theme.muted, fontSize: 13, paddingHorizontal: 8, paddingVertical: 8, fontWeight: "600" }}>Sem histórico ainda.</Text>}>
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
