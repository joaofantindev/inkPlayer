import { Scroll, Text, View } from "nsh";
import { store } from "../lib/store";
import { TrackRow } from "../components/TrackRow";
import { icons } from "../components/icons";

function SectionTitle(props: { title: string; subtitle?: string; action?: string; onAction?: () => void }) {
  return (
    <View class="flex-row items-end justify-between px-5 mb-3 mt-2">
      <View>
        <Text style={{ fontSize: 20, fontWeight: "800", color: "#f5f3ff" }}>{props.title}</Text>
        <If when={props.subtitle}>
          <Text style={{ fontSize: 12, color: "#8f88a3", marginTop: 3 }}>{props.subtitle}</Text>
        </If>
      </View>
      <If when={props.action && props.onAction}>
        <Text onPress={props.onAction} style={{ fontSize: 13, color: "#c4b5fd", fontWeight: "600" }}>{props.action}</Text>
      </If>
    </View>
  );
}

function QuickCard(props: { title: string; subtitle: string; accent: string; onPress: () => void }) {
  return (
    <View
      onPress={props.onPress}
      class="active:opacity-80"
      style={{ width: 150, padding: 14, borderRadius: 20, backgroundColor: "#171421", borderWidth: 1, borderColor: "#2a2438", marginRight: 12 }}
    >
      <View class="items-center justify-center rounded-2xl mb-10" style={{ width: 42, height: 42, backgroundColor: props.accent }}>
        <Text style={{ fontSize: 18, color: "#120d1f" }}>{icons.music}</Text>
      </View>
      <Text style={{ fontSize: 15, fontWeight: "700", color: "#f5f3ff" }}>{props.title}</Text>
      <Text style={{ fontSize: 11, color: "#9a93ad", marginTop: 4, numberOfLines: 2 }}>{props.subtitle}</Text>
    </View>
  );
}

export function HomeScreen(props: { onOpenSearch: () => void; onOpenPlaylists: () => void }) {
  const recent = () => store.recentTracks().slice(0, 4);
  const tracks = () => store.tracks().slice(0, 8);

  return (
    <Scroll style={{ flex: 1 }}>
      <View style={{ paddingBottom: 170 }}>
      <View style={{ paddingHorizontal: 20, paddingTop: 18, paddingBottom: 10 }}>
        <Text style={{ fontSize: 13, color: "#a79fba", fontWeight: "600" }}>INKPLAYER</Text>
        <Text style={{ fontSize: 32, fontWeight: "800", color: "#f5f3ff", marginTop: 4 }}>Sua música,</Text>
        <Text style={{ fontSize: 32, fontWeight: "800", color: "#c4b5fd", marginTop: -2 }}>com mais estilo.</Text>
        <Text style={{ fontSize: 13, color: "#8f88a3", marginTop: 10, lineHeight: 18 }}>
          Inspire-se no LarkPlayer: local, rápido e simples — com uma UI moderna e controles de remix.
        </Text>
      </View>

      <View style={{ paddingHorizontal: 20, marginTop: 8 }}>
        <View
          onPress={props.onOpenSearch}
          class="flex-row items-center gap-3 active:opacity-80"
          style={{ backgroundColor: "#171421", borderWidth: 1, borderColor: "#2b2638", borderRadius: 16, paddingHorizontal: 14, paddingVertical: 14 }}
        >
          <Text style={{ fontSize: 18, color: "#8f88a3" }}>{icons.search}</Text>
          <Text style={{ fontSize: 14, color: "#8f88a3" }}>Buscar músicas, artistas...</Text>
        </View>
      </View>

      <View style={{ marginTop: 22 }}>
        <SectionTitle title="Remix rápido" subtitle="Mude o clima da faixa na hora" />
        <Scroll horizontal>
          <View style={{ paddingHorizontal: 20, flexDirection: "row" }}>
            <QuickCard title="Slowed" subtitle="0.75x para um vibe mais suave" accent="#93c5fd" onPress={() => store.setRate(0.75)} />
            <QuickCard title="Normal" subtitle="Velocidade original" accent="#c4b5fd" onPress={() => store.setRate(1)} />
            <QuickCard title="Nightcore" subtitle="1.25x mais energia" accent="#f9a8d4" onPress={() => store.setRate(1.25)} />
            <QuickCard title="Sped Up" subtitle="1.5x para remix rápido" accent="#86efac" onPress={() => store.setRate(1.5)} />
          </View>
        </Scroll>
      </View>

      <If when={recent().length > 0}>
        <View style={{ marginTop: 22 }}>
          <SectionTitle title="Tocadas recentemente" subtitle="Continue de onde parou" />
          <View style={{ paddingHorizontal: 8 }}>
            <Each of={recent()}>
              {(track, index) => (
                <TrackRow track={track()} index={index()} onPress={() => store.playTrack(track(), recent())} context={recent()} />
              )}
            </Each>
          </View>
        </View>
      </If>

      <View style={{ marginTop: 22 }}>
        <SectionTitle title="Suas faixas" subtitle={store.scanStatus()} action="Playlists" onAction={props.onOpenPlaylists} />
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
  );
}
