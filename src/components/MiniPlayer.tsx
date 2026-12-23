import { Text, View } from "nsh";
import { store } from "../lib/store";
import { icons } from "./icons";
import { formatTime } from "../lib/format";
import { theme } from "./ui";

function MiniBtn(props: { icon: string; onPress: () => void; main?: boolean; playing?: boolean }) {
  const main = !!props.main;
  return (
    <View
      onPress={props.onPress}
      activeStyle={{ transform: [{ translateY: 3 }], borderBottomWidth: 2, marginTop: 3 }}
      class="items-center justify-center"
      style={{
        width: main ? 52 : 42,
        height: main ? 52 : 42,
        borderRadius: main ? 16 : 12,
        backgroundColor: main ? theme.green : "#232928",
        borderWidth: 2,
        borderColor: main ? theme.greenDark : "#3a4440",
        borderBottomWidth: 5,
        borderBottomColor: main ? theme.greenDeep : "#121615",
        transitionProperty: "all",
        transitionDuration: 120,
        transitionTimingFunction: "ease-out",
      }}
    >
      <Text style={{ fontSize: main ? 18 : 15, color: main ? "#10210a" : "#eef4f1", fontWeight: "900", marginLeft: main && !props.playing ? 2 : 0 }}>
        {props.icon}
      </Text>
    </View>
  );
}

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
            left: 14,
            right: 14,
            bottom: 104,
            backgroundColor: "#181d1b",
            borderRadius: 24,
            borderWidth: 2,
            borderColor: "#36413d",
            borderBottomWidth: 6,
            borderBottomColor: "#0b0e0d",
            overflow: "hidden",
          }}
        >
          <View style={{ height: 6, backgroundColor: "#252c29" }}>
            <View style={{ height: 6, width: `${progress() * 100}%`, backgroundColor: theme.green, transitionProperty: "all", transitionDuration: 250 }} />
          </View>
          <View class="flex-row items-center gap-4 px-4 py-4">
            <View
              onPress={props.onOpen}
              activeStyle={{ transform: [{ translateY: 2 }], borderBottomWidth: 2, marginTop: 2 }}
              class="items-center justify-center"
              style={{ width: 52, height: 52, borderRadius: 16, backgroundColor: "#223029", borderWidth: 2, borderColor: "#4a6a58", borderBottomWidth: 4, borderBottomColor: "#16211b" }}
            >
              <Text style={{ fontSize: 20, color: theme.green, fontWeight: "900" }}>{icons.music}</Text>
            </View>

            <View onPress={props.onOpen} class="flex-1" style={{ minWidth: 0 }}>
              <Text style={{ fontSize: 14, fontWeight: "900", color: theme.text, numberOfLines: 1 }}>{t().title}</Text>
              <Text style={{ fontSize: 11, color: theme.muted, numberOfLines: 1, marginTop: 5, fontWeight: "700" }}>
                {t().artist} · {formatTime(store.currentTime())}
              </Text>
            </View>

            <View class="flex-row items-center gap-2">
              <MiniBtn icon={icons.prev} onPress={() => store.prev()} />
              <MiniBtn icon={store.playing() ? icons.pause : icons.play} onPress={() => store.togglePlay()} main playing={store.playing()} />
              <MiniBtn icon={icons.next} onPress={() => store.next()} />
            </View>
          </View>
        </View>
      )}
    </If>
  );
}
