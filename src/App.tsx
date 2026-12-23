import { mount, signal, Text, View } from "nsh";
import { Dialog, NavPage } from "nsh/base";
import { HomeScreen } from "./screens/HomeScreen";
import { SearchScreen } from "./screens/SearchScreen";
import { LibraryScreen } from "./screens/LibraryScreen";
import { NowPlaying } from "./screens/NowPlaying";
import { MiniPlayer } from "./components/MiniPlayer";
import { icons } from "./components/icons";
import { theme } from "./components/ui";

type Tab = "home" | "search" | "library";

function TabButton(props: { active: boolean; label: string; icon: string; onPress: () => void }) {
  return (
    <View
      onPress={props.onPress}
      activeStyle={{ transform: [{ translateY: 2 }], borderBottomWidth: 2, marginTop: 2, opacity: 1 }}
      class="items-center justify-center gap-1"
      style={{
        flex: 1,
        paddingVertical: 8,
        marginHorizontal: 4,
        borderRadius: 16,
        backgroundColor: props.active ? "#1b2d22" : "transparent",
        borderWidth: 2,
        borderColor: props.active ? "#4f8f63" : "transparent",
        borderBottomWidth: props.active ? 4 : 0,
        borderBottomColor: props.active ? "#2f6a43" : "transparent",
        transitionProperty: "all",
        transitionDuration: 160,
        transitionTimingFunction: "ease-out",
      }}
    >
      <Text style={{ fontSize: 18, color: props.active ? theme.green : "#7f8d86", fontWeight: "900" }}>{props.icon}</Text>
      <Text style={{ fontSize: 11, fontWeight: "900", color: props.active ? "#ecfff1" : "#7f8d86" }}>
        {props.label}
      </Text>
    </View>
  );
}

function App() {
  const tab = signal<Tab>("home");
  const showPlayer = signal(false);

  return (
    <View style={{ flex: 1, backgroundColor: theme.bg }}>
      <View style={{ flex: 1 }}>
        <If when={tab() === "home"}>
          <HomeScreen onOpenSearch={() => tab.set("search")} onOpenPlaylists={() => tab.set("library")} />
        </If>
        <If when={tab() === "search"}>
          <SearchScreen />
        </If>
        <If when={tab() === "library"}>
          <LibraryScreen />
        </If>
      </View>

      <MiniPlayer onOpen={() => showPlayer.set(true)} />

      <View
        style={{
          position: "absolute",
          left: 14,
          right: 14,
          bottom: 14,
          paddingBottom: 10,
          paddingTop: 10,
          paddingHorizontal: 10,
          backgroundColor: "#181d1b",
          borderWidth: 2,
          borderColor: "#36413d",
          borderBottomWidth: 6,
          borderBottomColor: "#0b0e0d",
          borderRadius: 26,
          flexDirection: "row",
          gap: 6,
        }}
      >
        <TabButton active={tab() === "home"} label="INÍCIO" icon={icons.home} onPress={() => tab.set("home")} />
        <TabButton active={tab() === "search"} label="BUSCAR" icon={icons.search} onPress={() => tab.set("search")} />
        <TabButton active={tab() === "library"} label="BIBLIOTECA" icon={icons.playlist} onPress={() => tab.set("library")} />
      </View>

      <Dialog open={showPlayer()} onClose={() => showPlayer.set(false)} presentation="fullScreen">
        <NavPage title="Tocando agora" headerVisible={false} statusBar={{ foreground: "light" }}>
          <NowPlaying onClose={() => showPlayer.set(false)} />
        </NavPage>
      </Dialog>
    </View>
  );
}

mount(App);
