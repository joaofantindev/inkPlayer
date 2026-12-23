import { Text, View } from "nsh";
import type { Track } from "../lib/types";
import { formatTime } from "../lib/format";
import { store } from "../lib/store";
import { icons } from "./icons";

export function TrackRow(props: { track: Track; index?: number; onPress: () => void; context?: Track[]; compact?: boolean }) {
  const active = () => store.current()?.id === props.track.id;
  const fav = () => store.isFavorite(props.track.id);

  return (
    <View
      onPress={props.onPress}
      class={`flex-row items-center gap-3 px-4 ${props.compact ? "py-2.5" : "py-3"} active:opacity-70`}
      style={{ backgroundColor: active() ? "rgba(167,139,250,0.10)" : "transparent", borderRadius: 14 }}
    >
      <View
        class="items-center justify-center rounded-xl"
        style={{ width: 46, height: 46, backgroundColor: active() ? "#2f2550" : "#1f1a2d" }}
      >
        <Text style={{ fontSize: 18, color: active() ? "#c4b5fd" : "#8b839f" }}>
          {active() && store.playing() ? icons.music : (props.index != null ? String(props.index + 1) : icons.music)}
        </Text>
      </View>

      <View class="flex-1" style={{ minWidth: 0 }}>
        <Text
          style={{
            fontSize: 15,
            fontWeight: active() ? "700" : "600",
            color: active() ? "#e9ddff" : "#f5f3ff",
            numberOfLines: 1,
          }}
        >
          {props.track.title}
        </Text>
        <Text style={{ fontSize: 12, color: "#9a93ad", marginTop: 2, numberOfLines: 1 }}>
          {props.track.artist} · {props.track.album}
        </Text>
      </View>

      <View class="items-end gap-1">
        <Text
          onPress={() => store.toggleFavorite(props.track.id)}
          style={{ fontSize: 16, color: fav() ? "#f472b6" : "#6f6782", padding: 4 }}
        >
          {fav() ? icons.heart : icons.heartOutline}
        </Text>
        <If when={props.track.duration != null}>
          <Text style={{ fontSize: 11, color: "#7f7893" }}>{formatTime(props.track.duration || 0)}</Text>
        </If>
      </View>
    </View>
  );
}
