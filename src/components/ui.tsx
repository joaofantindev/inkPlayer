import { Text, View } from "nsh";

export const theme = {
  bg: "#0a0c0a",
  bg2: "#101412",
  surface: "#151a17",
  surface2: "#1a211d",
  surfaceSoft: "#121714",
  line: "#27312b",
  lineLight: "#3a4a40",
  text: "#f5f7f5",
  muted: "#96a39b",
  muted2: "#6f7c75",
  green: "#7dff9a",
  green2: "#39d98a",
  greenDark: "#163024",
  white: "#ffffff",
  danger: "#ff7b8a",
};

export function Screen(props: { children?: any; style?: any }) {
  return (
    <View style={{ flex: 1, backgroundColor: theme.bg, ...props.style }}>
      {/* soft ambient glow */}
      <View style={{ position: "absolute", top: -80, right: -40, width: 220, height: 220, borderRadius: 110, backgroundColor: "#7dff9a14" }} />
      <View style={{ position: "absolute", top: 180, left: -60, width: 180, height: 180, borderRadius: 90, backgroundColor: "#7dff9a0d" }} />
      {props.children}
    </View>
  );
}

export function GellyCard(props: { children?: any; onPress?: () => void; style?: any; active?: boolean; padding?: number; radius?: number }) {
  const radius = props.radius ?? 24;
  const pad = props.padding ?? 16;
  return (
    <View
      onPress={props.onPress}
      class={props.onPress ? "active:opacity-90" : undefined}
      style={{
        backgroundColor: props.active ? "#18251d" : theme.surface,
        borderRadius: radius,
        borderWidth: 1,
        borderColor: props.active ? "#5ee68a66" : theme.line,
        padding: pad,
        shadowColor: "#000000",
        shadowOpacity: 0.35,
        shadowRadius: 14,
        shadowOffsetY: 8,
        ...props.style,
      }}
    >
      {/* top shine */}
      <View
        style={{
          position: "absolute",
          left: 10,
          right: 10,
          top: 1,
          height: 16,
          borderRadius: 999,
          backgroundColor: "#ffffff10",
        }}
      />
      {/* bottom depth */}
      <View
        style={{
          position: "absolute",
          left: 14,
          right: 14,
          bottom: 2,
          height: 10,
          borderRadius: 999,
          backgroundColor: "#00000022",
        }}
      />
      {props.children}
    </View>
  );
}

export function GellyButton(props: {
  label: string;
  onPress?: () => void;
  tone?: "green" | "dark" | "ghost";
  icon?: string;
  style?: any;
  small?: boolean;
}) {
  const tone = props.tone ?? "dark";
  const bg = tone === "green" ? theme.green : tone === "ghost" ? "transparent" : "#1b2420";
  const fg = tone === "green" ? "#0b1510" : tone === "ghost" ? theme.muted : theme.text;
  const border = tone === "green" ? "#b8ffc8" : tone === "ghost" ? "transparent" : theme.lineLight;
  return (
    <View
      onPress={props.onPress}
      class="items-center justify-center flex-row gap-2 active:opacity-80"
      style={{
        backgroundColor: bg,
        borderRadius: 999,
        borderWidth: tone === "ghost" ? 0 : 1,
        borderColor: border,
        paddingHorizontal: props.small ? 12 : 18,
        paddingVertical: props.small ? 8 : 12,
        shadowColor: tone === "green" ? "#7dff9a" : "#000000",
        shadowOpacity: tone === "green" ? 0.25 : 0.2,
        shadowRadius: tone === "green" ? 12 : 8,
        shadowOffsetY: 4,
        ...props.style,
      }}
    >
      <If when={props.icon}>
        <Text style={{ color: fg, fontSize: props.small ? 13 : 15, fontWeight: "700" }}>{props.icon}</Text>
      </If>
      <Text style={{ color: fg, fontSize: props.small ? 13 : 14, fontWeight: "800" }}>{props.label}</Text>
    </View>
  );
}

export function IconBubble(props: { icon: string; onPress?: () => void; active?: boolean; size?: number; color?: string; bg?: string; style?: any }) {
  const size = props.size ?? 42;
  return (
    <View
      onPress={props.onPress}
      class="items-center justify-center active:opacity-75"
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: props.bg ?? (props.active ? "#1f3a2a" : "#171d1a"),
        borderWidth: 1,
        borderColor: props.active ? "#7dff9a88" : "#2c3832",
        shadowColor: props.active ? "#7dff9a" : "#000000",
        shadowOpacity: props.active ? 0.2 : 0.25,
        shadowRadius: 8,
        shadowOffsetY: 4,
        ...props.style,
      }}
    >
      <Text style={{ fontSize: Math.round(size * 0.42), color: props.color ?? (props.active ? theme.green : "#d8e2dc"), fontWeight: "700" }}>
        {props.icon}
      </Text>
    </View>
  );
}

export function SectionTitle(props: { title: string; subtitle?: string; action?: string; onAction?: () => void }) {
  return (
    <View class="flex-row items-end justify-between px-5 mb-3 mt-2">
      <View style={{ flex: 1, paddingRight: 12 }}>
        <Text style={{ fontSize: 20, fontWeight: "800", color: theme.text }}>{props.title}</Text>
        <If when={props.subtitle}>
          <Text style={{ fontSize: 12, color: theme.muted, marginTop: 3, numberOfLines: 2 }}>{props.subtitle}</Text>
        </If>
      </View>
      <If when={props.action && props.onAction}>
        <View onPress={props.onAction} class="active:opacity-70" style={{ paddingVertical: 6, paddingHorizontal: 10, borderRadius: 999, backgroundColor: "#18211b", borderWidth: 1, borderColor: "#2d3a33" }}>
          <Text style={{ fontSize: 12, color: theme.green, fontWeight: "700" }}>{props.action}</Text>
        </View>
      </If>
    </View>
  );
}
