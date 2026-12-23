import { Text, View } from "nsh";
import { Slider } from "nsh/base";
import { store } from "../lib/store";
import { icons } from "../components/icons";
import { formatTime } from "../lib/format";
import { Card, IconButton, Pill, Screen, theme } from "../components/ui";

export function NowPlaying(props: { onClose: () => void }) {
  const track = () => store.current();
  const progress = () => {
    const d = store.duration();
    return d > 0 ? Math.max(0, Math.min(100, (store.currentTime() / d) * 100)) : 0;
  };

  return (
    <Screen style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 28 }}>
      <View class="flex-row items-center justify-between mb-4">
        <IconButton icon={icons.back} onPress={props.onClose} size={44} />
        <View style={{ paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12, backgroundColor: "#1a211e", borderWidth: 2, borderColor: "#33403a", borderBottomWidth: 4, borderBottomColor: "#101413" }}>
          <Text style={{ fontSize: 11, color: theme.green, fontWeight: "900", letterSpacing: 1 }}>TOCANDO AGORA</Text>
        </View>
        <View style={{ width: 44, height: 44 }} />
      </View>

      <If when={track()} else={<Text style={{ color: theme.muted }}>Nenhuma faixa selecionada.</Text>}>
        {(t) => (
          <View style={{ flex: 1 }}>
            <Card radius={30} padding={20} style={{ alignItems: "center", justifyContent: "center", marginTop: 8, marginBottom: 22, backgroundColor: "#141917" }}>
              <View
                class="items-center justify-center"
                style={{
                  width: 250,
                  height: 250,
                  borderRadius: 125,
                  backgroundColor: "#1f2724",
                  borderWidth: 3,
                  borderColor: "#3a4742",
                  borderBottomWidth: 8,
                  borderBottomColor: "#101413",
                }}
              >
                <View style={{ position: "absolute", width: 186, height: 186, borderRadius: 93, backgroundColor: "#1a3324", borderWidth: 2, borderColor: "#4a7a5a" }} />
                <View style={{ position: "absolute", width: 104, height: 104, borderRadius: 52, backgroundColor: theme.green, borderWidth: 2, borderColor: theme.greenDark }} />
                <View style={{ position: "absolute", width: 24, height: 24, borderRadius: 12, backgroundColor: "#10210a" }} />
                <Text style={{ fontSize: 60, color: "#eafff0", marginTop: -76, fontWeight: "900" }}>{icons.music}</Text>
              </View>
            </Card>

            <View class="flex-row items-start justify-between gap-4">
              <View class="flex-1" style={{ minWidth: 0 }}>
                <Text style={{ fontSize: 28, fontWeight: "900", color: theme.text, numberOfLines: 2 }}>{t().title}</Text>
                <Text style={{ fontSize: 15, color: "#d5dfda", marginTop: 6, numberOfLines: 1, fontWeight: "700" }}>{t().artist}</Text>
                <Text style={{ fontSize: 12, color: theme.muted, marginTop: 3, numberOfLines: 1, fontWeight: "700" }}>{t().album}</Text>
              </View>
              <IconButton
                icon={store.isFavorite(t().id) ? icons.heart : icons.heartOutline}
                onPress={() => store.toggleFavorite(t().id)}
                tone={store.isFavorite(t().id) ? "green" : "dark"}
                color={store.isFavorite(t().id) ? "#10210a" : "#eef4f1"}
                size={48}
              />
            </View>

            <View style={{ marginTop: 26 }}>
              <Slider
                value={progress()}
                min={0}
                max={100}
                onChange={({ value }) => {
                  const d = store.duration();
                  if (d > 0) store.seek((Number(value) / 100) * d);
                }}
                trackClass="h-3 rounded-full bg-[#252c29]"
                rangeClass="h-3 rounded-full bg-[#58cc02]"
                thumbClass="w-6 h-6 rounded-full bg-[#f4fff7] border-2 border-[#46a302]"
              />
              <View class="flex-row justify-between mt-2">
                <Text style={{ fontSize: 12, color: theme.muted, fontWeight: "800" }}>{formatTime(store.currentTime())}</Text>
                <Text style={{ fontSize: 12, color: theme.muted, fontWeight: "800" }}>{formatTime(store.duration())}</Text>
              </View>
            </View>

            <View class="flex-row items-center justify-center gap-3 mt-5">
              <IconButton icon={icons.shuffle} onPress={() => store.toggleShuffle()} active={store.shuffleOn()} />
              <IconButton icon={icons.prev} onPress={() => store.prev()} size={54} />
              <IconButton
                icon={store.playing() ? icons.pause : icons.play}
                onPress={() => store.togglePlay()}
                tone="green"
                size={84}
                style={{ borderRadius: 28 }}
              />
              <IconButton icon={icons.next} onPress={() => store.next()} size={54} />
              <IconButton icon={store.repeat() === "one" ? icons.repeatOne : icons.repeat} onPress={() => store.cycleRepeat()} active={store.repeat() !== "off"} />
            </View>

            <Card radius={24} padding={16} style={{ marginTop: 24 }}>
              <View class="flex-row items-center justify-between mb-3">
                <Text style={{ fontSize: 16, fontWeight: "900", color: theme.text }}>REMIX / VELOCIDADE</Text>
                <View style={{ paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10, backgroundColor: "#1a2a1f", borderWidth: 2, borderColor: "#3f6a4a" }}>
                  <Text style={{ fontSize: 12, color: theme.green, fontWeight: "900" }}>{store.rate().toFixed(2)}x</Text>
                </View>
              </View>
              <View class="flex-row gap-2 flex-wrap">
                {[0.75, 1, 1.25, 1.5, 2].map((r) => (
                  <Pill label={`${r}x`} active={store.rate() === r} onPress={() => store.setRate(r)} />
                ))}
              </View>
              <Text style={{ fontSize: 12, color: theme.muted, marginTop: 10, lineHeight: 18, fontWeight: "600" }}>
                Slowed, normal ou sped up. Estilo remix rápido, no toque.
              </Text>
            </Card>
          </View>
        )}
      </If>
    </Screen>
  );
}
