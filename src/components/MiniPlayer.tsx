import { Text, View } from "nsh";
import { store } from "../lib/store";
import { icons } from "./icons";
import { formatTime } from "../lib/format";
import { theme } from "./ui";

export function MiniPlayer(props: { onOpen: () => void }) {
  const track = () => store.current();
  const progress = () => {
    const d = store.duration();
    return d > 0 ? Math.max(0, Math.min(1, store.currentTime() / d)) : 0;
  };

  return (
    <If when={track()}>
      {(t) => (
        <View
          style={{
            position: "absolute",
            left: 12,
            right: 12,
            bottom: 92,
            backgroundColor: "#151b18f2",
            borderRadius: 28,
            borderWidth: 1,
            borderColor: "#33403a",
            overflow: "hidden",
            shadowColor: "#000000",
            shadowOpacity: 0.35,
            shadowRadius: 18,
            shadowOffsetY: 10,
          }}
        >
          <View style={{ height: 4, backgroundColor: "#202925" }}>
            <View style={{ height: 4, width: `${progress() * 100}%`, backgroundColor: theme.green, borderRadius: 999 }} />
          </View>
          <View style={{ position: "absolute", left: 18, right: 18, top: 5, height: 10, borderRadius: 999, backgroundColor: "#ffffff10" }} />
          <View class="flex-row items-center gap-3 px-3 py-3">
            <View
              onPress={props.onOpen}
              class="items-center justify-center active:opacity-80"
              style={{ width: 48, height: 48, borderRadius: 16, backgroundColor: "#1d2a23", borderWidth: 1, borderColor: "#42524a" }}
            >
              <Text style={{ fontSize: 20, color: theme.green }}>{icons.music}</Text>
            </View>

            <View onPress={props.onOpen} class="flex-1" style={{ minWidth: 0 }}>
              <Text style={{ fontSize: 14, fontWeight: "800", color: theme.text, numberOfLines: 1 }}>{t().title}</Text>
              <Text style={{ fontSize: 11, color: theme.muted, numberOfLines: 1, marginTop: 3 }}>
                {t().artist} · {formatTime(store.currentTime())}
              </Text>
            </View>

            <View class="flex-row items-center gap-1">
              <View onPress={() => store.prev()} class="items-center justify-center rounded-full active:opacity-60" style={{ width: 36, height: 36, backgroundColor: "#1a211e", borderWidth: 1, borderColor: "#2d3833" }}>
                <Text style={{ fontSize: 15, color: "#e6ece8" }}>{icons.prev}</Text>
              </View>
              <View
                onPress={() => store.togglePlay()}
                class="items-center justify-center active:opacity-85"
                style={{ width: 46, height: 46, borderRadius: 23, backgroundColor: theme.green, borderWidth: 1, borderColor: "#c9ffd5", shadowColor: "#7dff9a", shadowOpacity: 0.28, shadowRadius: 10, shadowOffsetY: 4 }}
              >
                <Text style={{ fontSize: 17, color: "#0f1a13", fontWeight: "800", marginLeft: store.playing() ? 0 : 2 }}>
                  {store.playing() ? icons.pause : icons.play}
                </Text>
              </View>
              <View onPress={() => store.next()} class="items-center justify-center rounded-full active:opacity-60" style={{ width: 36, height: 36, backgroundColor: "#1a211e", borderWidth: 1, borderColor: "#2d3833" }}>
                <Text style={{ fontSize: 15, color: "#e6ece8" }}>{icons.next}</Text>
              </View>
            </View>
          </View>
        </View>
      )}
    </If>
  );
}
