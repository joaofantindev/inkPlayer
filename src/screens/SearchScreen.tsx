import { Scroll, Text, View } from "nsh";
import { Input } from "nsh/base";
import { store } from "../lib/store";
import { TrackRow } from "../components/TrackRow";
import { icons } from "../components/icons";

export function SearchScreen() {
  const results = () => store.filteredTracks();
  return (
    <View style={{ flex: 1 }}>
      <View style={{ paddingHorizontal: 20, paddingTop: 18, paddingBottom: 10 }}>
        <Text style={{ fontSize: 28, fontWeight: "800", color: "#f5f3ff" }}>Buscar</Text>
        <Text style={{ fontSize: 13, color: "#8f88a3", marginTop: 4 }}>Encontre faixas pelo nome, artista ou álbum.</Text>
      </View>

      <View style={{ paddingHorizontal: 20, marginBottom: 10 }}>
        <View style={{ backgroundColor: "#171421", borderWidth: 1, borderColor: "#2b2638", borderRadius: 16, paddingHorizontal: 12, paddingVertical: 4 }}>
          <Input
            value={store.search()}
            onChange={({ value }) => store.search.set(value)}
            placeholder="O que você quer ouvir?"
            style={{ color: "#f5f3ff", fontSize: 15, paddingVertical: 10 }}
          />
        </View>
      </View>

      <Scroll style={{ flex: 1 }}>
        <View style={{ paddingHorizontal: 8, paddingBottom: 170 }}>
        <If when={results().length > 0} else={
          <View style={{ padding: 28, alignItems: "center", gap: 10 }}>
            <Text style={{ fontSize: 28, color: "#6f6782" }}>{icons.search}</Text>
            <Text style={{ fontSize: 15, color: "#d8d2ea", fontWeight: "600" }}>Nada encontrado</Text>
            <Text style={{ fontSize: 12, color: "#8f88a3", textAlign: "center" }}>
              Tente outro nome. Quando a biblioteca local estiver conectada, suas músicas do SnapTube/downloads aparecem aqui.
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
  );
}
