import { Text, View } from "nsh";

export const theme = {
  bg: "#0f1110",
  bg2: "#141716",
  surface: "#181c1a",
  surface2: "#1f2522",
  line: "#2d3632",
  lineStrong: "#44514b",
  text: "#f7faf8",
  muted: "#a3b0a9",
  muted2: "#7f8d86",
  green: "#58cc02",
  greenDark: "#46a302",
  greenDeep: "#2f7a12",
  greenSoft: "#18351a",
  white: "#ffffff",
  danger: "#ff5d6c",
  dangerDark: "#d94856",
};

export function Screen(props: { children?: any; style?: any }) {
  return (
    <View style={{ flex: 1, backgroundColor: theme.bg, ...props.style }}>
      {props.children}
    </View>
  );
}

export function Card(props: { children?: any; onPress?: () => void; style?: any; active?: boolean; padding?: number; radius?: number; tone?: "default" | "green" }) {
  const radius = props.radius ?? 20;
  const pad = props.padding ?? 16;
  const green = props.tone === "green" || props.active;
  return (
    <View
      onPress={props.onPress}
      class={props.onPress ? "active:opacity-95" : undefined}
      style={{
        backgroundColor: green ? "#17261a" : theme.surface,
        borderRadius: radius,
        borderWidth: 2,
        borderColor: green ? theme.green : theme.line,
        borderBottomWidth: 5,
        borderBottomColor: green ? theme.greenDark : "#0a0d0c",
        padding: pad,
        transitionProperty: "all",
        transitionDuration: 180,
        transitionTimingFunction: "ease-out",
        ...props.style,
      }}
    >
      {props.children}
    </View>
  );
}

export function ChunkyButton(props: {
  label: string;
  onPress?: () => void;
  tone?: "green" | "dark" | "white" | "ghost";
  icon?: string;
  style?: any;
  small?: boolean;
  fill?: boolean;
}) {
  const tone = props.tone ?? "dark";
  const isGreen = tone === "green";
  const isWhite = tone === "white";
  const isGhost = tone === "ghost";
  const bg = isGreen ? theme.green : isWhite ? "#f4f7f5" : isGhost ? "transparent" : "#202725";
  const face = isGreen ? theme.greenDark : isWhite ? "#cfd8d3" : isGhost ? "transparent" : "#121615";
  const fg = isGreen ? "#10210a" : isWhite ? "#121614" : isGhost ? theme.muted : theme.text;
  const border = isGreen ? theme.greenDark : isWhite ? "#cfd8d3" : isGhost ? "transparent" : "#353f3b";
  const hPad = props.small ? 14 : 20;
  const vPad = props.small ? 10 : 14;
  return (
    <View
      onPress={props.onPress}
      class="items-center justify-center flex-row gap-2 active:opacity-100"
      activeStyle={isGhost ? { opacity: 0.7 } : { transform: [{ translateY: 3 }], borderBottomWidth: 2, marginTop: 3 }}
      style={{
        backgroundColor: bg,
        borderRadius: 16,
        borderWidth: isGhost ? 0 : 2,
        borderColor: border,
        borderBottomWidth: isGhost ? 0 : 5,
        borderBottomColor: face,
        paddingHorizontal: hPad,
        paddingVertical: vPad,
        minHeight: props.small ? 40 : 48,
        alignSelf: props.fill ? "stretch" : "flex-start",
        transitionProperty: "all",
        transitionDuration: 120,
        transitionTimingFunction: "ease-out",
        ...props.style,
      }}
    >
      <If when={props.icon}>
        <Text style={{ color: fg, fontSize: props.small ? 14 : 16, fontWeight: "900" }}>{props.icon}</Text>
      </If>
      <Text style={{ color: fg, fontSize: props.small ? 13 : 15, fontWeight: "900", letterSpacing: 0.3 }}>{props.label}</Text>
    </View>
  );
}

export function IconButton(props: { icon: string; onPress?: () => void; active?: boolean; size?: number; color?: string; bg?: string; style?: any; tone?: "dark" | "green" | "white" }) {
  const size = props.size ?? 46;
  const tone = props.tone ?? (props.active ? "green" : "dark");
  const bg = props.bg ?? (tone === "green" ? theme.green : tone === "white" ? "#f4f7f5" : "#202725");
  const face = tone === "green" ? theme.greenDark : tone === "white" ? "#cfd8d3" : "#121615";
  const border = tone === "green" ? theme.greenDark : tone === "white" ? "#cfd8d3" : "#353f3b";
  const color = props.color ?? (tone === "green" ? "#10210a" : tone === "white" ? "#121614" : "#eef4f1");
  return (
    <View
      onPress={props.onPress}
      class="items-center justify-center active:opacity-100"
      activeStyle={{ transform: [{ translateY: 3 }], borderBottomWidth: 2, marginTop: 3 }}
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.35),
        backgroundColor: bg,
        borderWidth: 2,
        borderColor: border,
        borderBottomWidth: 5,
        borderBottomColor: face,
        transitionProperty: "all",
        transitionDuration: 120,
        transitionTimingFunction: "ease-out",
        ...props.style,
      }}
    >
      <Text style={{ fontSize: Math.round(size * 0.4), color, fontWeight: "900" }}>
        {props.icon}
      </Text>
    </View>
  );
}

export function SectionTitle(props: { title: string; subtitle?: string; action?: string; onAction?: () => void }) {
  return (
    <View class="flex-row items-end justify-between px-5 mb-3 mt-2">
      <View style={{ flex: 1, paddingRight: 12 }}>
        <Text style={{ fontSize: 22, fontWeight: "900", color: theme.text }}>{props.title}</Text>
        <If when={props.subtitle}>
          <Text style={{ fontSize: 12, color: theme.muted, marginTop: 4, numberOfLines: 2 }}>{props.subtitle}</Text>
        </If>
      </View>
      <If when={props.action && props.onAction}>
        <ChunkyButton label={props.action} onPress={props.onAction} small tone="dark" />
      </If>
    </View>
  );
}

export function Pill(props: { label: string; active?: boolean; onPress?: () => void }) {
  return (
    <View
      onPress={props.onPress}
      activeStyle={{ transform: [{ translateY: 2 }], borderBottomWidth: 2, marginTop: 2 }}
      style={{
        paddingHorizontal: 14,
        paddingVertical: 10,
        borderRadius: 14,
        backgroundColor: props.active ? theme.green : "#202725",
        borderWidth: 2,
        borderColor: props.active ? theme.greenDark : "#353f3b",
        borderBottomWidth: 4,
        borderBottomColor: props.active ? theme.greenDeep : "#121615",
        minWidth: 56,
        alignItems: "center",
        transitionProperty: "all",
        transitionDuration: 120,
        transitionTimingFunction: "ease-out",
      }}
    >
      <Text style={{ fontSize: 13, color: props.active ? "#10210a" : theme.text, fontWeight: "900" }}>{props.label}</Text>
    </View>
  );
}
