import { Scroll, Text, View } from "nsh";
import { store } from "../lib/store";
import { TrackRow } from "../components/TrackRow";
import { icons } from "../components/icons";
import { GellyCard, IconBubble, Screen, SectionTitle, theme } from "../components/ui";

function QuickCard(props: { title: string; subtitle: string; icon: string; active?: boolean; onPress: () => void }) {
  return (
    <GellyCard onPress={props.onPress} active={props.active} radius={26} padding={14} style={{ width: 150, marginRight: 12 }}>
      <View class="items-center justify-center" style={{ width: 44, height: 44, borderRadius: 16, backgroundColor: props.active ? "#7dff9a" : "#202925", borderWidth: 1, borderColor: props.active ? "#caffd7" : "#38443e", marginBottom: 28 }}>
        <Text style={{ fontSize: 18, color: props.active ? "#102015" : theme.green }}>{props.icon}</Text>
      </View>
      <Text style={{ fontSize: 16, fontWeight: "800", color: theme.text }}>{props.title}</Text>
      <Text style={{ fontSize: 11, color: theme.muted, marginTop: 4, numberOfLines: 2 }}>{props.subtitle}</Text>
    </GellyCard>
  );
}

export function HomeScreen(props: { onOpenSearch: () => void; onOpenPlaylists: () => void }) {
  const recent = () => store.recentTracks().slice(0, 4);
  const tracks = () => store.tracks().slice(0, 8);
  const rate = () => store.rate();

  return (
    <Screen>
      <Scroll style={{ flex: 1 }}>
        <View style={{ paddingBottom: 180 }}>
          <View style={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 8 }}>
            <View class="flex-row items-center justify-between">
              <View style={{ paddingHorizontal: 12, paddingVertical: 7, borderRadius: 999, backgroundColor: "#141a17", borderWidth: 1, borderColor: "#2d3833" }}>
                <Text style={{ fontSize: 11, color: theme.green, fontWeight: "800", letterSpacing: 1 }}>INKPLAYER</Text>
              </View>
              <IconBubble icon={icons.scan} onPress={() => store.scanLocalLibrary()} />
            </View>
            <Text style={{ fontSize: 36, fontWeight: "800", color: theme.text, marginTop: 16, lineHeight: 40 }}>Sinta a música.</Text>
            <Text style={{ fontSize: 36, fontWeight: "800", color: theme.green, marginTop: -4, lineHeight: 40 }}>No seu ritmo.</Text>
            <Text style={{ fontSize: 13, color: theme.muted, marginTop: 12, lineHeight: 19 }}>
              Player local com visual gelly, controles rápidos e remix por velocidade.
            </Text>
          </View>

          <View style={{ paddingHorizontal: 20, marginTop: 10 }}>
            <GellyCard onPress={props.onOpenSearch} radius={22} padding={14} style={{ backgroundColor: "#131815" }}>
              <View class="flex-row items-center gap-3">
                <View class="items-center justify-center" style={{ width: 38, height: 38, borderRadius: 14, backgroundColor: "#1d2622", borderWidth: 1, borderColor: "#34403a" }}>
                  <Text style={{ fontSize: 18, color: theme.green }}>{icons.search}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontSize: 14, color: "#dce5e0", fontWeight: "700" }}>Buscar músicas, artistas...</Text>
                  <Text style={{ fontSize: 11, color: theme.muted2, marginTop: 2 }}>Local / downloads / SnapTube</Text>
                </View>
              </View>
            </GellyCard>
          </View>

          <View style={{ marginTop: 24 }}>
            <SectionTitle title="Remix rápido" subtitle="Toque para mudar a velocidade" />
            <Scroll horizontal>
              <View style={{ paddingHorizontal: 20, flexDirection: "row" }}>
                <QuickCard title="Slowed" subtitle="0.75x vibe suave" icon="~" active={rate() === 0.75} onPress={() => store.setRate(0.75)} />
                <QuickCard title="Normal" subtitle="velocidade original" icon="●" active={rate() === 1} onPress={() => store.setRate(1)} />
                <QuickCard title="Nightcore" subtitle="1.25x mais energia" icon="▲" active={rate() === 1.25} onPress={() => store.setRate(1.25)} />
                <QuickCard title="Sped Up" subtitle="1.5x remix rápido" icon="⚡" active={rate() === 1.5} onPress={() => store.setRate(1.5)} />
              </View>
            </Scroll>
          </View>

          <View style={{ paddingHorizontal: 20, marginTop: 18 }}>
            <GellyCard radius={24} padding={16} style={{ backgroundColor: "#121714" }}>
              <View class="flex-row items-center justify-between">
                <View>
                  <Text style={{ fontSize: 13, color: theme.muted, fontWeight: "700" }}>BIBLIOTECA LOCAL</Text>
                  <Text style={{ fontSize: 22, color: theme.text, fontWeight: "800", marginTop: 4 }}>{store.tracks().length} faixas</Text>
                </View>
                <IconBubble icon={icons.play} active onPress={() => { const t = store.tracks()[0]; if (t) store.playTrack(t, store.tracks()); }} size={50} />
              </View>
              <Text style={{ fontSize: 12, color: theme.muted, marginTop: 10, lineHeight: 17 }}>{store.scanStatus()}</Text>
            </GellyCard>
          </View>

          <If when={recent().length > 0}>
            <View style={{ marginTop: 24 }}>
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
            <SectionTitle title="Suas faixas" subtitle="Toque para reproduzir" action="Playlists" onAction={props.onOpenPlaylists} />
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
