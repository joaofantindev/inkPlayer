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
      class="flex-row items-center gap-3 px-3 active:opacity-80"
      style={{
        marginHorizontal: 8,
        marginBottom: 8,
        paddingVertical: props.compact ? 10 : 12,
        backgroundColor: active() ? "#18251d" : "#141916",
        borderRadius: 20,
        borderWidth: 1,
        borderColor: active() ? "#6ef28f55" : "#252e29",
        shadowColor: active() ? "#7dff9a" : "#000000",
        shadowOpacity: active() ? 0.12 : 0.18,
        shadowRadius: 10,
        shadowOffsetY: 5,
      }}
    >
      <View
        class="items-center justify-center"
        style={{
          width: 46,
          height: 46,
          borderRadius: 16,
          backgroundColor: active() ? "#1f3a2a" : "#1b211e",
          borderWidth: 1,
          borderColor: active() ? "#7dff9a66" : "#303a35",
        }}
      >
        <Text style={{ fontSize: 17, color: active() ? theme.green : "#cfd8d3", fontWeight: "700" }}>
          {active() && store.playing() ? icons.music : (props.index != null ? String(props.index + 1) : icons.music)}
        </Text>
      </View>

      <View class="flex-1" style={{ minWidth: 0 }}>
        <Text
          style={{
            fontSize: 15,
            fontWeight: active() ? "800" : "700",
            color: active() ? "#ecfff2" : theme.text,
            numberOfLines: 1,
          }}
        >
          {props.track.title}
        </Text>
        <Text style={{ fontSize: 12, color: theme.muted, marginTop: 3, numberOfLines: 1 }}>
          {props.track.artist} · {props.track.album}
        </Text>
      </View>

      <View class="items-end gap-1">
        <View
          onPress={() => store.toggleFavorite(props.track.id)}
          class="items-center justify-center active:opacity-70"
          style={{ width: 30, height: 30, borderRadius: 15, backgroundColor: fav() ? "#2a1a20" : "#1a201d", borderWidth: 1, borderColor: fav() ? "#ff8fa055" : "#2e3833" }}
        >
          <Text style={{ fontSize: 14, color: fav() ? "#ff8fb0" : "#7e8a84" }}>
            {fav() ? icons.heart : icons.heartOutline}
          </Text>
        </View>
        <If when={props.track.duration != null}>
          <Text style={{ fontSize: 11, color: "#7f8a84" }}>{formatTime(props.track.duration || 0)}</Text>
        </If>
      </View>
    </View>
  );
}
