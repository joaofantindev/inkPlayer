import { Scroll, Text, View } from "nsh";
import { Input } from "nsh/base";
import { store } from "../lib/store";
import { TrackRow } from "../components/TrackRow";
import { icons } from "../components/icons";
import { Card, Screen, theme } from "../components/ui";

export function SearchScreen() {
  const results = () => store.filteredTracks();
  return (
    <Screen>
      <View style={{ flex: 1 }}>
        <View style={{ paddingHorizontal: 20, paddingTop: 24, paddingBottom: 14 }}>
          <Text style={{ fontSize: 12, color: theme.green, fontWeight: "900", letterSpacing: 1 }}>BUSCA</Text>
          <Text style={{ fontSize: 36, fontWeight: "900", color: theme.text, marginTop: 8 }}>Encontrar</Text>
          <Text style={{ fontSize: 14, color: theme.muted, marginTop: 8, fontWeight: "600" }}>Nome, artista ou álbum.</Text>
        </View>

        <View style={{ paddingHorizontal: 20, marginBottom: 16 }}>
          <Card radius={18} padding={8}>
            <View class="flex-row items-center gap-3 px-3">
              <Text style={{ fontSize: 18, color: theme.green, fontWeight: "900" }}>{icons.search}</Text>
              <Input
                value={store.search()}
                onChange={({ value }) => store.search.set(value)}
                placeholder="O que você quer ouvir?"
                style={{ color: theme.text, fontSize: 15, paddingVertical: 14, flex: 1 }}
              />
            </View>
          </Card>
        </View>

        <Scroll style={{ flex: 1 }}>
          <View style={{ paddingHorizontal: 12, paddingBottom: 210, gap: 4 }}>
            <If when={results().length > 0} else={
              <View style={{ padding: 32, alignItems: "center", gap: 14 }}>
                <View class="items-center justify-center" style={{ width: 80, height: 80, borderRadius: 22, backgroundColor: "#1a211e", borderWidth: 2, borderColor: "#33403a", borderBottomWidth: 5, borderBottomColor: "#101413" }}>
                  <Text style={{ fontSize: 30, color: "#8a9690", fontWeight: "900" }}>{icons.search}</Text>
                </View>
                <Text style={{ fontSize: 18, color: theme.text, fontWeight: "900" }}>Nada encontrado</Text>
                <Text style={{ fontSize: 13, color: theme.muted, textAlign: "center", lineHeight: 20, fontWeight: "600" }}>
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
