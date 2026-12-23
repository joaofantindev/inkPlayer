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
    <View onPress={props.onPress} class="items-center justify-center gap-1 active:opacity-75" style={{ flex: 1, paddingVertical: 8 }}>
      <View
        class="items-center justify-center"
        style={{
          width: 44,
          height: 34,
          borderRadius: 17,
          backgroundColor: props.active ? "#1f3528" : "transparent",
          borderWidth: 1,
          borderColor: props.active ? "#6ef28f66" : "transparent",
        }}
      >
        <Text style={{ fontSize: 18, color: props.active ? theme.green : "#7f8a84" }}>{props.icon}</Text>
      </View>
      <Text style={{ fontSize: 11, fontWeight: props.active ? "800" : "600", color: props.active ? "#eafff0" : "#7f8a84" }}>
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
          left: 12,
          right: 12,
          bottom: 10,
          paddingBottom: 8,
          paddingTop: 8,
          paddingHorizontal: 10,
          backgroundColor: "#141a17f2",
          borderWidth: 1,
          borderColor: "#2f3a35",
          borderRadius: 28,
          flexDirection: "row",
          shadowColor: "#000000",
          shadowOpacity: 0.35,
          shadowRadius: 18,
          shadowOffsetY: 10,
        }}
      >
        <View style={{ position: "absolute", left: 18, right: 18, top: 2, height: 10, borderRadius: 999, backgroundColor: "#ffffff10" }} />
        <TabButton active={tab() === "home"} label="Início" icon={icons.home} onPress={() => tab.set("home")} />
        <TabButton active={tab() === "search"} label="Buscar" icon={icons.search} onPress={() => tab.set("search")} />
        <TabButton active={tab() === "library"} label="Biblioteca" icon={icons.playlist} onPress={() => tab.set("library")} />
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
