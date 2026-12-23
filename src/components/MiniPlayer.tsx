import { Text, View } from "nsh";
import { store } from "../lib/store";
import { icons } from "./icons";
import { formatTime } from "../lib/format";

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
            bottom: 86,
            backgroundColor: "#1a1528ee",
            borderRadius: 18,
            borderWidth: 1,
            borderColor: "#342c4a",
            overflow: "hidden",
          }}
        >
          <View style={{ height: 3, backgroundColor: "#2a2440" }}>
            <View style={{ height: 3, width: `${progress() * 100}%`, backgroundColor: "#a78bfa" }} />
          </View>
          <View class="flex-row items-center gap-3 px-3 py-2.5">
            <View
              onPress={props.onOpen}
              class="items-center justify-center rounded-xl"
              style={{ width: 44, height: 44, backgroundColor: "#2d2445" }}
            >
              <Text style={{ fontSize: 18, color: "#c4b5fd" }}>{icons.music}</Text>
            </View>

            <View onPress={props.onOpen} class="flex-1" style={{ minWidth: 0 }}>
              <Text style={{ fontSize: 14, fontWeight: "700", color: "#f5f3ff", numberOfLines: 1 }}>{t().title}</Text>
              <Text style={{ fontSize: 11, color: "#9a93ad", numberOfLines: 1, marginTop: 2 }}>
                {t().artist} · {formatTime(store.currentTime())}
              </Text>
            </View>

            <View class="flex-row items-center gap-1">
              <View onPress={() => store.prev()} class="items-center justify-center rounded-full active:opacity-60" style={{ width: 36, height: 36 }}>
                <Text style={{ fontSize: 16, color: "#d8d2ea" }}>{icons.prev}</Text>
              </View>
              <View
                onPress={() => store.togglePlay()}
                class="items-center justify-center rounded-full active:opacity-80"
                style={{ width: 42, height: 42, backgroundColor: "#a78bfa" }}
              >
                <Text style={{ fontSize: 16, color: "#160f29", fontWeight: "700" }}>
                  {store.playing() ? icons.pause : icons.play}
                </Text>
              </View>
              <View onPress={() => store.next()} class="items-center justify-center rounded-full active:opacity-60" style={{ width: 36, height: 36 }}>
                <Text style={{ fontSize: 16, color: "#d8d2ea" }}>{icons.next}</Text>
              </View>
            </View>
          </View>
        </View>
      )}
    </If>
  );
}
