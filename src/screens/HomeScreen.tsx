import { Scroll, Text, View } from "nsh";
import { store } from "../lib/store";
import { TrackRow } from "../components/TrackRow";
import { icons } from "../components/icons";
import { Card, ChunkyButton, IconButton, Pill, Screen, SectionTitle, theme } from "../components/ui";

export function HomeScreen(props: { onOpenSearch: () => void; onOpenPlaylists: () => void }) {
  const recent = () => store.recentTracks().slice(0, 4);
  const tracks = () => store.tracks().slice(0, 8);
  const rate = () => store.rate();

  return (
    <Screen>
      <Scroll style={{ flex: 1 }}>
        <View style={{ paddingBottom: 190 }}>
          <View style={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 8 }}>
            <View class="flex-row items-center justify-between">
              <View style={{ paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, backgroundColor: "#1a211e", borderWidth: 2, borderColor: "#33403a", borderBottomWidth: 4, borderBottomColor: "#101413" }}>
                <Text style={{ fontSize: 11, color: theme.green, fontWeight: "900", letterSpacing: 1 }}>INKPLAYER</Text>
              </View>
              <IconButton icon={icons.scan} onPress={() => store.scanLocalLibrary()} size={44} />
            </View>

            <Text style={{ fontSize: 38, fontWeight: "900", color: theme.text, marginTop: 18, lineHeight: 42 }}>TOQUE.</Text>
            <Text style={{ fontSize: 38, fontWeight: "900", color: theme.green, marginTop: -6, lineHeight: 42 }}>OUÇA. REMIXE.</Text>
            <Text style={{ fontSize: 14, color: theme.muted, marginTop: 12, lineHeight: 20, fontWeight: "600" }}>
              Sua música local, com botões 3D no estilo Duolingo e controles rápidos.
            </Text>

            <View class="flex-row gap-3 mt-4">
              <ChunkyButton
                label="TOCAR"
                icon={icons.play}
                tone="green"
                onPress={() => { const t = store.current() ?? store.tracks()[0]; if (t) store.playTrack(t, store.tracks()); }}
              />
              <ChunkyButton label="BUSCAR" icon={icons.search} tone="white" onPress={props.onOpenSearch} />
            </View>
          </View>

          <View style={{ paddingHorizontal: 20, marginTop: 14 }}>
            <Card onPress={props.onOpenSearch} radius={20} padding={14}>
              <View class="flex-row items-center gap-3">
                <View class="items-center justify-center" style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: "#223029", borderWidth: 2, borderColor: "#4a6a58", borderBottomWidth: 4, borderBottomColor: "#16211b" }}>
                  <Text style={{ fontSize: 18, color: theme.green, fontWeight: "900" }}>{icons.search}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 15, color: theme.text, fontWeight: "900" }}>Buscar músicas</Text>
                  <Text style={{ fontSize: 12, color: theme.muted, marginTop: 2, fontWeight: "600" }}>Artista, faixa, álbum ou pasta</Text>
                </View>
                <Text style={{ fontSize: 20, color: theme.muted, fontWeight: "900" }}>›</Text>
              </View>
            </Card>
          </View>

          <View style={{ marginTop: 24 }}>
            <SectionTitle title="Remix rápido" subtitle="Escolha a velocidade do som" />
            <View style={{ paddingHorizontal: 20, flexDirection: "row", gap: 10, flexWrap: "wrap" }}>
              <Pill label="0.75x" active={rate() === 0.75} onPress={() => store.setRate(0.75)} />
              <Pill label="1x" active={rate() === 1} onPress={() => store.setRate(1)} />
              <Pill label="1.25x" active={rate() === 1.25} onPress={() => store.setRate(1.25)} />
              <Pill label="1.5x" active={rate() === 1.5} onPress={() => store.setRate(1.5)} />
            </View>
          </View>

          <View style={{ paddingHorizontal: 20, marginTop: 22 }}>
            <Card radius={22} padding={16} tone="green">
              <View class="flex-row items-center justify-between">
                <View style={{ flex: 1, paddingRight: 12 }}>
                  <Text style={{ fontSize: 12, color: "#bde7c8", fontWeight: "900", letterSpacing: 0.8 }}>BIBLIOTECA LOCAL</Text>
                  <Text style={{ fontSize: 28, color: theme.text, fontWeight: "900", marginTop: 4 }}>{store.tracks().length} faixas</Text>
                  <Text style={{ fontSize: 12, color: "#d3e3d8", marginTop: 8, lineHeight: 18, fontWeight: "600" }}>{store.scanStatus()}</Text>
                </View>
                <IconButton icon={icons.play} tone="green" size={56} onPress={() => { const t = store.tracks()[0]; if (t) store.playTrack(t, store.tracks()); }} />
              </View>
            </Card>
          </View>

          <If when={recent().length > 0}>
            <View style={{ marginTop: 26 }}>
              <SectionTitle title="Recentes" subtitle="Continue de onde parou" />
              <View style={{ paddingHorizontal: 8 }}>
                <Each of={recent()}>
                  {(track, index) => (
                    <TrackRow track={track()} index={index()} onPress={() => store.playTrack(track(), recent())} context={recent()} />
                  )}
                </Each>
              </View>
            </View>
          </If>

          <View style={{ marginTop: 24 }}>
            <SectionTitle title="Suas faixas" subtitle="Toque para reproduzir" action="PLAYLISTS" onAction={props.onOpenPlaylists} />
            <View style={{ paddingHorizontal: 8 }}>
              <Each of={tracks()}>
                {(track, index) => (
                  <TrackRow track={track()} index={index()} onPress={() => store.playTrack(track(), store.tracks())} context={store.tracks()} />
                )}
              </Each>
            </View>
          </View>
        </View>
      </Scroll>
    </Screen>
  );
}
