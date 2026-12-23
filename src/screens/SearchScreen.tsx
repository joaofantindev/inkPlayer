import { Scroll, Text, View } from "nsh";
import { Input } from "nsh/base";
import { store } from "../lib/store";
import { TrackRow } from "../components/TrackRow";
import { icons } from "../components/icons";
import { GellyCard, Screen, theme } from "../components/ui";

export function SearchScreen() {
  const results = () => store.filteredTracks();
  return (
    <Screen>
      <View style={{ flex: 1 }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 20, paddingBottom: 10 }}>
          <Text style={{ fontSize: 12, color: theme.green, fontWeight: "800", letterSpacing: 1 }}>BUSCA</Text>
          <Text style={{ fontSize: 32, fontWeight: "800", color: theme.text, marginTop: 6 }}>Encontrar música</Text>
          <Text style={{ fontSize: 13, color: theme.muted, marginTop: 6 }}>Nome, artista ou álbum.</Text>
        </View>

        <View style={{ paddingHorizontal: 20, marginBottom: 12 }}>
          <GellyCard radius={22} padding={6} style={{ backgroundColor: "#131815" }}>
            <View class="flex-row items-center gap-2 px-3">
              <Text style={{ fontSize: 18, color: theme.green }}>{icons.search}</Text>
              <Input
                value={store.search()}
                onChange={({ value }) => store.search.set(value)}
                placeholder="O que você quer ouvir?"
                style={{ color: theme.text, fontSize: 15, paddingVertical: 12, flex: 1 }}
              />
            </View>
          </GellyCard>
        </View>

        <Scroll style={{ flex: 1 }}>
          <View style={{ paddingHorizontal: 8, paddingBottom: 180 }}>
            <If when={results().length > 0} else={
              <View style={{ padding: 28, alignItems: "center", gap: 10 }}>
                <View class="items-center justify-center" style={{ width: 72, height: 72, borderRadius: 24, backgroundColor: "#171d1a", borderWidth: 1, borderColor: "#2d3833" }}>
                  <Text style={{ fontSize: 30, color: "#6f7c75" }}>{icons.search}</Text>
                </View>
                <Text style={{ fontSize: 16, color: theme.text, fontWeight: "700" }}>Nada encontrado</Text>
                <Text style={{ fontSize: 12, color: theme.muted, textAlign: "center", lineHeight: 18 }}>
                  Tente outro nome. Quando a biblioteca local estiver conectada, seus downloads/SnapTube aparecem aqui.
                </Text>
              </View>
            }>
              <Each of={results()}>
                {(track, index) => (
                  <TrackRow track={track()} index={index()} onPress={() => store.playTrack(track(), results())} context={results()} />
                )}
              </Each>
            </If>
          </View>
        </Scroll>
      </View>
    </Screen>
  );
}
