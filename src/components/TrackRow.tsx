import { Text, View } from "nsh";
import type { Track } from "../lib/types";
import { formatTime } from "../lib/format";
import { store } from "../lib/store";
import { icons } from "./icons";
import { theme } from "./ui";

export function TrackRow(props: { track: Track; index?: number; onPress: () => void; context?: Track[]; compact?: boolean }) {
  const active = () => store.current()?.id === props.track.id;
  const fav = () => store.isFavorite(props.track.id);

  return (
    <View
      onPress={props.onPress}
      activeStyle={{ transform: [{ translateY: 2 }], borderBottomWidth: 2, marginTop: 2, opacity: 1 }}
      class="flex-row items-center gap-4 px-4"
      style={{
        marginHorizontal: 4,
        marginBottom: 12,
        paddingVertical: props.compact ? 12 : 14,
        backgroundColor: active() ? "#18261b" : "#191d1b",
        borderRadius: 18,
        borderWidth: 2,
        borderColor: active() ? theme.green : "#313a36",
        borderBottomWidth: 5,
        borderBottomColor: active() ? theme.greenDark : "#0f1211",
        transitionProperty: "all",
        transitionDuration: 140,
        transitionTimingFunction: "ease-out",
      }}
    >
      <View
        class="items-center justify-center"
        style={{
          width: 50,
          height: 50,
          borderRadius: 14,
          backgroundColor: active() ? theme.green : "#252b29",
          borderWidth: 2,
          borderColor: active() ? theme.greenDark : "#3a4440",
          borderBottomWidth: 4,
          borderBottomColor: active() ? theme.greenDeep : "#141817",
        }}
      >
        <Text style={{ fontSize: 17, color: active() ? "#10210a" : "#eef4f1", fontWeight: "900" }}>
          {active() && store.playing() ? icons.music : (props.index != null ? String(props.index + 1) : icons.music)}
        </Text>
      </View>

      <View class="flex-1" style={{ minWidth: 0 }}>
        <Text
          style={{
            fontSize: 15,
            fontWeight: "900",
            color: active() ? "#f3fff5" : theme.text,
            numberOfLines: 1,
          }}
        >
          {props.track.title}
        </Text>
        <Text style={{ fontSize: 12, color: theme.muted, marginTop: 5, numberOfLines: 1, fontWeight: "600" }}>
          {props.track.artist} · {props.track.album}
        </Text>
      </View>

      <View class="items-end gap-2">
        <View
          onPress={() => store.toggleFavorite(props.track.id)}
          activeStyle={{ transform: [{ scale: 0.92 }] }}
          class="items-center justify-center"
          style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: fav() ? "#3a1d24" : "#232928", borderWidth: 2, borderColor: fav() ? "#ff8fa0" : "#394340" }}
        >
          <Text style={{ fontSize: 14, color: fav() ? "#ff9aaa" : "#8a9690", fontWeight: "900" }}>
            {fav() ? icons.heart : icons.heartOutline}
          </Text>
        </View>
        <If when={props.track.duration != null}>
          <Text style={{ fontSize: 11, color: "#85918b", fontWeight: "700" }}>{formatTime(props.track.duration || 0)}</Text>
        </If>
      </View>
    </View>
  );
}
