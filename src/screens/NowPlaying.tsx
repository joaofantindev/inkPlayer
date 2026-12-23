import { Scroll, Text, View, signal } from "nsh";
import { Input, Slider } from "nsh/base";
import { store } from "../lib/store";
import { icons } from "../components/icons";
import { formatTime } from "../lib/format";
import { Card, ChunkyButton, IconButton, Pill, Screen, theme } from "../components/ui";

export function NowPlaying(props: { onClose: () => void }) {
  const track = () => store.current();
  const progress = () => {
    const d = store.duration();
    return d > 0 ? Math.max(0, Math.min(100, (store.currentTime() / d) * 100)) : 0;
  };
  const tab = signal<"player" | "lyrics" | "remix">("player");

  return (
    <Screen style={{ paddingHorizontal: 20, paddingTop: 16, paddingBottom: 20 }}>
      <View class="flex-row items-center justify-between mb-5">
        <IconButton icon={icons.back} onPress={props.onClose} size={46} />
        <View style={{ paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12, backgroundColor: "#1a211e", borderWidth: 2, borderColor: "#33403a", borderBottomWidth: 4, borderBottomColor: "#101413" }}>
          <Text style={{ fontSize: 11, color: theme.green, fontWeight: "900", letterSpacing: 1 }}>TOCANDO AGORA</Text>
        </View>
        <View style={{ width: 46, height: 46 }} />
      </View>

      <If when={track()} else={<Text style={{ color: theme.muted }}>Nenhuma faixa selecionada.</Text>}>
        {(t) => (
          <View style={{ flex: 1 }}>
            <View class="flex-row gap-3 mb-4">
              <Pill label="PLAYER" active={tab() === "player"} onPress={() => tab.set("player")} />
              <Pill label="LETRAS" active={tab() === "lyrics"} onPress={() => tab.set("lyrics")} />
              <Pill label="REMIX" active={tab() === "remix"} onPress={() => tab.set("remix")} />
            </View>

            <Scroll style={{ flex: 1 }}>
              <View style={{ paddingBottom: 40, gap: 18 }}>
                <Card radius={30} padding={20} style={{ alignItems: "center", justifyContent: "center", backgroundColor: "#141917" }}>
                  <View
                    class="items-center justify-center"
                    style={{
                      width: 240,
                      height: 240,
                      borderRadius: 120,
                      backgroundColor: "#1f2724",
                      borderWidth: 3,
                      borderColor: "#3a4742",
                      borderBottomWidth: 8,
                      borderBottomColor: "#101413",
                    }}
                  >
                    <View style={{ position: "absolute", width: 176, height: 176, borderRadius: 88, backgroundColor: "#1a3324", borderWidth: 2, borderColor: "#4a7a5a" }} />
                    <View style={{ position: "absolute", width: 98, height: 98, borderRadius: 49, backgroundColor: theme.green, borderWidth: 2, borderColor: theme.greenDark }} />
                    <View style={{ position: "absolute", width: 24, height: 24, borderRadius: 12, backgroundColor: "#10210a" }} />
                    <Text style={{ fontSize: 56, color: "#eafff0", marginTop: -70, fontWeight: "900" }}>{icons.music}</Text>
                  </View>
                </Card>

                <View class="flex-row items-start justify-between gap-4">
                  <View class="flex-1" style={{ minWidth: 0 }}>
                    <Text style={{ fontSize: 28, fontWeight: "900", color: theme.text, numberOfLines: 2 }}>{t().title}</Text>
                    <Text style={{ fontSize: 15, color: "#d5dfda", marginTop: 8, numberOfLines: 1, fontWeight: "700" }}>{t().artist}</Text>
                    <Text style={{ fontSize: 12, color: theme.muted, marginTop: 4, numberOfLines: 1, fontWeight: "700" }}>{t().album}</Text>
                  </View>
                  <IconButton
                    icon={store.isFavorite(t().id) ? icons.heart : icons.heartOutline}
                    onPress={() => store.toggleFavorite(t().id)}
                    tone={store.isFavorite(t().id) ? "green" : "dark"}
                    color={store.isFavorite(t().id) ? "#10210a" : "#eef4f1"}
                    size={50}
                  />
                </View>

                <View style={{ gap: 8 }}>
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
                  <View class="flex-row justify-between">
                    <Text style={{ fontSize: 12, color: theme.muted, fontWeight: "800" }}>{formatTime(store.currentTime())}</Text>
                    <Text style={{ fontSize: 12, color: theme.muted, fontWeight: "800" }}>{formatTime(store.duration())}</Text>
                  </View>
                </View>

                <View class="flex-row items-center justify-center gap-3 mt-2">
                  <IconButton icon={icons.shuffle} onPress={() => store.toggleShuffle()} active={store.shuffleOn()} />
                  <IconButton icon={icons.prev} onPress={() => store.prev()} size={56} />
                  <IconButton
                    icon={store.playing() ? icons.pause : icons.play}
                    onPress={() => store.togglePlay()}
                    tone="green"
                    size={86}
                    style={{ borderRadius: 30 }}
                  />
                  <IconButton icon={icons.next} onPress={() => store.next()} size={56} />
                  <IconButton icon={store.repeat() === "one" ? icons.repeatOne : icons.repeat} onPress={() => store.cycleRepeat()} active={store.repeat() !== "off"} />
                </View>

                <If when={tab() === "lyrics"}>
                  <Card radius={24} padding={18}>
                    <View style={{ gap: 12 }}>
                      <View class="flex-row items-center justify-between">
                        <Text style={{ fontSize: 18, fontWeight: "900", color: theme.text }}>LETRAS</Text>
                        <Text style={{ fontSize: 11, color: theme.muted, fontWeight: "800" }}>EDITÁVEL</Text>
                      </View>
                      <Text style={{ fontSize: 12, color: theme.muted, lineHeight: 18, fontWeight: "600" }}>
                        Escreva ou cole a letra desta música. Fica salva no aparelho.
                      </Text>
                      <View style={{ backgroundColor: "#111514", borderWidth: 2, borderColor: "#313a36", borderRadius: 16, paddingHorizontal: 12, paddingVertical: 8 }}>
                        <Input
                          multiline
                          value={store.getLyrics(t().id)}
                          onChange={({ value }) => store.setLyrics(t().id, value)}
                          placeholder="Cole a letra aqui..."
                          style={{ color: theme.text, fontSize: 14, lineHeight: 22, minHeight: 220, paddingVertical: 8 }}
                        />
                      </View>
                    </View>
                  </Card>
                </If>

                <If when={tab() === "remix"}>
                  <Card radius={24} padding={18}>
                    <View style={{ gap: 16 }}>
                      <View class="flex-row items-center justify-between">
                        <Text style={{ fontSize: 18, fontWeight: "900", color: theme.text }}>REMIX / EQUALIZADOR</Text>
                        <View style={{ paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10, backgroundColor: "#1a2a1f", borderWidth: 2, borderColor: "#3f6a4a" }}>
                          <Text style={{ fontSize: 12, color: theme.green, fontWeight: "900" }}>{store.rate().toFixed(2)}x</Text>
                        </View>
                      </View>

                      <View style={{ gap: 10 }}>
                        <Text style={{ fontSize: 12, color: theme.muted, fontWeight: "900" }}>VELOCIDADE</Text>
                        <View class="flex-row gap-2 flex-wrap">
                          {[0.75, 1, 1.25, 1.5, 2].map((r) => (
                            <Pill label={`${r}x`} active={store.rate() === r} onPress={() => store.setRate(r)} />
                          ))}
                        </View>
                      </View>

                      <View style={{ gap: 10 }}>
                        <Text style={{ fontSize: 12, color: theme.muted, fontWeight: "900" }}>PRESETS</Text>
                        <View class="flex-row gap-2 flex-wrap">
                          {["Flat", "Bass", "Pop", "Rock", "Vocal"].map((p) => (
                            <Pill label={p} active={store.eq().preset === p} onPress={() => store.applyEqPreset(p)} />
                          ))}
                        </View>
                      </View>

                      {([
                        ["Graves", "bass"],
                        ["Médios", "mid"],
                        ["Agudos", "treble"],
                      ] as const).map(([label, key]) => (
                        <View style={{ gap: 8 }}>
                          <View class="flex-row items-center justify-between">
                            <Text style={{ fontSize: 13, color: theme.text, fontWeight: "800" }}>{label}</Text>
                            <Text style={{ fontSize: 12, color: theme.green, fontWeight: "900" }}>{store.eq()[key]}</Text>
                          </View>
                          <Slider
                            value={store.eq()[key]}
                            min={0}
                            max={100}
                            onChange={({ value }) => store.setEq(key, Number(value))}
                            trackClass="h-3 rounded-full bg-[#252c29]"
                            rangeClass="h-3 rounded-full bg-[#58cc02]"
                            thumbClass="w-6 h-6 rounded-full bg-[#f4fff7] border-2 border-[#46a302]"
                          />
                        </View>
                      ))}

                      <Text style={{ fontSize: 12, color: theme.muted, lineHeight: 18, fontWeight: "600" }}>
                        O equalizador salva suas preferências (preset/níveis). A aplicação no áudio depende do suporte de áudio nativo/plataforma.
                      </Text>
                    </View>
                  </Card>
                </If>

                <If when={tab() === "player"}>
                  <Card radius={22} padding={16}>
                    <View class="flex-row gap-3 flex-wrap">
                      <ChunkyButton label="ABRIR LETRAS" tone="white" small onPress={() => tab.set("lyrics")} />
                      <ChunkyButton label="ABRIR REMIX" tone="green" small onPress={() => tab.set("remix")} />
                    </View>
                  </Card>
                </If>
              </View>
            </Scroll>
          </View>
        )}
      </If>
    </Screen>
  );
}
