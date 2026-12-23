import { Text, View } from "nsh";
import { Slider } from "nsh/base";
import { store } from "../lib/store";
import { icons } from "../components/icons";
import { formatTime } from "../lib/format";
import { GellyCard, IconBubble, Screen, theme } from "../components/ui";

function ActionPill(props: { label: string; active?: boolean; onPress: () => void }) {
  return (
    <View
      onPress={props.onPress}
      class="px-3 py-2 active:opacity-75"
      style={{
        borderRadius: 999,
        backgroundColor: props.active ? "#7dff9a" : "#1a211d",
        borderWidth: 1,
        borderColor: props.active ? "#caffd7" : "#2f3a34",
        shadowColor: props.active ? "#7dff9a" : "#000000",
        shadowOpacity: props.active ? 0.22 : 0.12,
        shadowRadius: 8,
        shadowOffsetY: 3,
        minWidth: 52,
        alignItems: "center",
      }}
    >
      <Text style={{ fontSize: 12, color: props.active ? "#102015" : "#d3ddd7", fontWeight: "800" }}>{props.label}</Text>
    </View>
  );
}

export function NowPlaying(props: { onClose: () => void }) {
  const track = () => store.current();
  const progress = () => {
    const d = store.duration();
    return d > 0 ? Math.max(0, Math.min(100, (store.currentTime() / d) * 100)) : 0;
  };

  return (
    <Screen style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 28 }}>
      <View class="flex-row items-center justify-between mb-4">
        <IconBubble icon={icons.back} onPress={props.onClose} size={40} />
        <View style={{ paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, backgroundColor: "#141a17", borderWidth: 1, borderColor: "#2d3833" }}>
          <Text style={{ fontSize: 11, color: theme.green, fontWeight: "800", letterSpacing: 1 }}>TOCANDO AGORA</Text>
        </View>
        <View style={{ width: 40, height: 40 }} />
      </View>

      <If when={track()} else={<Text style={{ color: theme.muted }}>Nenhuma faixa selecionada.</Text>}>
        {(t) => (
          <View style={{ flex: 1 }}>
            <GellyCard radius={38} padding={20} style={{ alignItems: "center", justifyContent: "center", marginTop: 8, marginBottom: 22, backgroundColor: "#121714" }}>
              <View
                class="items-center justify-center"
                style={{
                  width: 250,
                  height: 250,
                  borderRadius: 125,
                  backgroundColor: "#18201c",
                  borderWidth: 1,
                  borderColor: "#34423b",
                }}
              >
                <View style={{ position: "absolute", width: 190, height: 190, borderRadius: 95, backgroundColor: "#1d2b24", borderWidth: 1, borderColor: "#3b4d44" }} />
                <View style={{ position: "absolute", width: 112, height: 112, borderRadius: 56, backgroundColor: "#24362d", borderWidth: 1, borderColor: "#5a8f70" }} />
                <View style={{ position: "absolute", width: 28, height: 28, borderRadius: 14, backgroundColor: theme.green }} />
                <Text style={{ fontSize: 64, color: "#dfffe8", marginTop: -76 }}>{icons.music}</Text>
              </View>
            </GellyCard>

            <View class="flex-row items-start justify-between gap-4">
              <View class="flex-1" style={{ minWidth: 0 }}>
                <Text style={{ fontSize: 26, fontWeight: "800", color: theme.text, numberOfLines: 2 }}>{t().title}</Text>
                <Text style={{ fontSize: 14, color: "#c8d5cf", marginTop: 6, numberOfLines: 1 }}>{t().artist}</Text>
                <Text style={{ fontSize: 12, color: theme.muted, marginTop: 3, numberOfLines: 1 }}>{t().album}</Text>
              </View>
              <IconBubble
                icon={store.isFavorite(t().id) ? icons.heart : icons.heartOutline}
                onPress={() => store.toggleFavorite(t().id)}
                active={store.isFavorite(t().id)}
                color={store.isFavorite(t().id) ? "#ff8fb0" : "#cfd8d3"}
                bg={store.isFavorite(t().id) ? "#2a1a20" : "#171d1a"}
                size={46}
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
                trackClass="h-2 rounded-full bg-[#232c28]"
                rangeClass="h-2 rounded-full bg-[#7dff9a]"
                thumbClass="w-5 h-5 rounded-full bg-[#f4fff7] border-2 border-[#7dff9a]"
              />
              <View class="flex-row justify-between mt-2">
                <Text style={{ fontSize: 12, color: theme.muted }}>{formatTime(store.currentTime())}</Text>
                <Text style={{ fontSize: 12, color: theme.muted }}>{formatTime(store.duration())}</Text>
              </View>
            </View>

            <View class="flex-row items-center justify-center gap-4 mt-5">
              <IconBubble icon={icons.shuffle} onPress={() => store.toggleShuffle()} active={store.shuffleOn()} />
              <IconBubble icon={icons.prev} onPress={() => store.prev()} size={50} />
              <View
                onPress={() => store.togglePlay()}
                class="items-center justify-center active:opacity-85"
                style={{ width: 78, height: 78, borderRadius: 39, backgroundColor: theme.green, borderWidth: 1, borderColor: "#d3ffe0", shadowColor: "#7dff9a", shadowOpacity: 0.35, shadowRadius: 18, shadowOffsetY: 8 }}
              >
                <Text style={{ fontSize: 30, color: "#102015", fontWeight: "800", marginLeft: store.playing() ? 0 : 4 }}>
                  {store.playing() ? icons.pause : icons.play}
                </Text>
              </View>
              <IconBubble icon={icons.next} onPress={() => store.next()} size={50} />
              <IconBubble icon={store.repeat() === "one" ? icons.repeatOne : icons.repeat} onPress={() => store.cycleRepeat()} active={store.repeat() !== "off"} />
            </View>

            <GellyCard radius={24} padding={16} style={{ marginTop: 24, backgroundColor: "#121714" }}>
              <View class="flex-row items-center justify-between mb-3">
                <Text style={{ fontSize: 15, fontWeight: "800", color: theme.text }}>Remix / velocidade</Text>
                <View style={{ paddingHorizontal: 10, paddingVertical: 5, borderRadius: 999, backgroundColor: "#1a2a21", borderWidth: 1, borderColor: "#3f6a52" }}>
                  <Text style={{ fontSize: 12, color: theme.green, fontWeight: "800" }}>{store.rate().toFixed(2)}x</Text>
                </View>
              </View>
              <View class="flex-row gap-2 flex-wrap">
                {[0.75, 1, 1.25, 1.5, 2].map((r) => (
                  <ActionPill label={`${r}x`} active={store.rate() === r} onPress={() => store.setRate(r)} />
                ))}
              </View>
              <Text style={{ fontSize: 11, color: theme.muted, marginTop: 10, lineHeight: 16 }}>
                Deixe mais lento (slowed) ou mais rápido (sped up/nightcore) para remixar na hora.
              </Text>
            </GellyCard>
          </View>
        )}
      </If>
    </Screen>
  );
}
