import { Text, View } from "nsh";
import { Slider } from "nsh/base";
import { store } from "../lib/store";
import { icons } from "../components/icons";
import { formatTime } from "../lib/format";

function ActionPill(props: { label: string; active?: boolean; onPress: () => void }) {
  return (
    <View
      onPress={props.onPress}
      class="px-3 py-2 rounded-full active:opacity-70"
      style={{ backgroundColor: props.active ? "#3a2d5f" : "#1f1a2d", borderWidth: 1, borderColor: props.active ? "#7c6ab0" : "#2d2740" }}
    >
      <Text style={{ fontSize: 12, color: props.active ? "#e6dcff" : "#b8b1ca", fontWeight: "600" }}>{props.label}</Text>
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
    <View style={{ flex: 1, backgroundColor: "#0b0a10", paddingHorizontal: 20, paddingTop: 16, paddingBottom: 28 }}>
      <View class="flex-row items-center justify-between mb-4">
        <View onPress={props.onClose} class="items-center justify-center rounded-full active:opacity-60" style={{ width: 38, height: 38, backgroundColor: "#1b1727" }}>
          <Text style={{ fontSize: 24, color: "#d8d2ea", marginTop: -2 }}>{icons.back}</Text>
        </View>
        <Text style={{ fontSize: 13, color: "#9a93ad", fontWeight: "600" }}>TOCANDO AGORA</Text>
        <View style={{ width: 38, height: 38 }} />
      </View>

      <If when={track()} else={<Text style={{ color: "#9a93ad" }}>Nenhuma faixa selecionada.</Text>}>
        {(t) => (
          <View style={{ flex: 1 }}>
            <View
              class="items-center justify-center self-center"
              style={{
                width: 280,
                height: 280,
                borderRadius: 36,
                backgroundColor: "#1a1428",
                borderWidth: 1,
                borderColor: "#3a2f57",
                marginTop: 10,
                marginBottom: 24,
                shadowColor: "#7c3aed",
                shadowOpacity: 0.25,
                shadowRadius: 24,
              }}
            >
              <View style={{ position: "absolute", width: 220, height: 220, borderRadius: 110, backgroundColor: "#241a3a" }} />
              <View style={{ position: "absolute", width: 120, height: 120, borderRadius: 60, backgroundColor: "#34265a" }} />
              <Text style={{ fontSize: 72, color: "#c4b5fd" }}>{icons.music}</Text>
            </View>

            <View class="flex-row items-start justify-between gap-4">
              <View class="flex-1" style={{ minWidth: 0 }}>
                <Text style={{ fontSize: 24, fontWeight: "800", color: "#f5f3ff", numberOfLines: 2 }}>{t().title}</Text>
                <Text style={{ fontSize: 14, color: "#a79fba", marginTop: 6, numberOfLines: 1 }}>{t().artist}</Text>
                <Text style={{ fontSize: 12, color: "#7f7893", marginTop: 2, numberOfLines: 1 }}>{t().album}</Text>
              </View>
              <View
                onPress={() => store.toggleFavorite(t().id)}
                class="items-center justify-center rounded-full active:opacity-70"
                style={{ width: 44, height: 44, backgroundColor: "#1b1727" }}
              >
                <Text style={{ fontSize: 22, color: store.isFavorite(t().id) ? "#f472b6" : "#8b839f" }}>
                  {store.isFavorite(t().id) ? icons.heart : icons.heartOutline}
                </Text>
              </View>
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
                trackClass="h-1.5 rounded-full bg-[#2a2440]"
                rangeClass="h-1.5 rounded-full bg-[#a78bfa]"
                thumbClass="w-4 h-4 rounded-full bg-[#e9ddff] border-2 border-[#a78bfa]"
              />
              <View class="flex-row justify-between mt-2">
                <Text style={{ fontSize: 12, color: "#8f88a3" }}>{formatTime(store.currentTime())}</Text>
                <Text style={{ fontSize: 12, color: "#8f88a3" }}>{formatTime(store.duration())}</Text>
              </View>
            </View>

            <View class="flex-row items-center justify-center gap-5 mt-5">
              <View onPress={() => store.toggleShuffle()} class="items-center justify-center rounded-full active:opacity-60" style={{ width: 44, height: 44 }}>
                <Text style={{ fontSize: 20, color: store.shuffleOn() ? "#c4b5fd" : "#7f7893" }}>{icons.shuffle}</Text>
              </View>
              <View onPress={() => store.prev()} class="items-center justify-center rounded-full active:opacity-70" style={{ width: 52, height: 52, backgroundColor: "#1b1727" }}>
                <Text style={{ fontSize: 22, color: "#efeaff" }}>{icons.prev}</Text>
              </View>
              <View
                onPress={() => store.togglePlay()}
                class="items-center justify-center rounded-full active:opacity-85"
                style={{ width: 74, height: 74, backgroundColor: "#a78bfa" }}
              >
                <Text style={{ fontSize: 28, color: "#160f29", fontWeight: "800", marginLeft: store.playing() ? 0 : 3 }}>
                  {store.playing() ? icons.pause : icons.play}
                </Text>
              </View>
              <View onPress={() => store.next()} class="items-center justify-center rounded-full active:opacity-70" style={{ width: 52, height: 52, backgroundColor: "#1b1727" }}>
                <Text style={{ fontSize: 22, color: "#efeaff" }}>{icons.next}</Text>
              </View>
              <View onPress={() => store.cycleRepeat()} class="items-center justify-center rounded-full active:opacity-60" style={{ width: 44, height: 44 }}>
                <Text style={{ fontSize: 20, color: store.repeat() !== "off" ? "#c4b5fd" : "#7f7893" }}>
                  {store.repeat() === "one" ? icons.repeatOne : icons.repeat}
                </Text>
              </View>
            </View>

            <View style={{ marginTop: 26, padding: 16, backgroundColor: "#14111d", borderRadius: 20, borderWidth: 1, borderColor: "#262135" }}>
              <View class="flex-row items-center justify-between mb-3">
                <Text style={{ fontSize: 14, fontWeight: "700", color: "#f5f3ff" }}>Remix / Velocidade</Text>
                <Text style={{ fontSize: 12, color: "#a78bfa", fontWeight: "700" }}>{store.rate().toFixed(2)}x</Text>
              </View>
              <View class="flex-row gap-2 flex-wrap">
                {[0.75, 1, 1.25, 1.5, 2].map((r) => (
                  <ActionPill label={`${r}x`} active={store.rate() === r} onPress={() => store.setRate(r)} />
                ))}
              </View>
              <Text style={{ fontSize: 11, color: "#7f7893", marginTop: 10 }}>
                Ajuste a velocidade para um efeito de remix rápido. (O controle aplica na reprodução atual/quando a faixa reinicia conforme plataforma.)
              </Text>
            </View>
          </View>
        )}
      </If>
    </View>
  );
}
