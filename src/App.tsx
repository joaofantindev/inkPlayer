import { mount, signal, Text, View } from "nsh";
import { Dialog, NavPage } from "nsh/base";
import { store } from "./lib/store";
import { HomeScreen } from "./screens/HomeScreen";
import { SearchScreen } from "./screens/SearchScreen";
import { LibraryScreen } from "./screens/LibraryScreen";
import { NowPlaying } from "./screens/NowPlaying";
import { MiniPlayer } from "./components/MiniPlayer";
import { icons } from "./components/icons";

type Tab = "home" | "search" | "library";

function TabButton(props: { tab: Tab; active: boolean; label: string; icon: string; onPress: () => void }) {
  return (
    <View onPress={props.onPress} class="items-center justify-center gap-1 active:opacity-70" style={{ flex: 1, paddingVertical: 10 }}>
      <Text style={{ fontSize: 18, color: props.active ? "#c4b5fd" : "#7f7893" }}>{props.icon}</Text>
      <Text style={{ fontSize: 11, fontWeight: props.active ? "700" : "500", color: props.active ? "#e9ddff" : "#7f7893" }}>
        {props.label}
      </Text>
      <View style={{ width: 18, height: 3, borderRadius: 999, backgroundColor: props.active ? "#a78bfa" : "transparent", marginTop: 2 }} />
    </View>
  );
}

function App() {
  const tab = signal<Tab>("home");
  const showPlayer = signal(false);

  return (
    <View style={{ flex: 1, backgroundColor: "#0b0a10" }}>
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
          left: 0,
          right: 0,
          bottom: 0,
          paddingBottom: 10,
          paddingTop: 6,
          paddingHorizontal: 12,
          backgroundColor: "#120f1bf2",
          borderTopWidth: 1,
          borderTopColor: "#241f31",
          flexDirection: "row",
        }}
      >
        <TabButton tab="home" active={tab() === "home"} label="Início" icon={icons.home} onPress={() => tab.set("home")} />
        <TabButton tab="search" active={tab() === "search"} label="Buscar" icon={icons.search} onPress={() => tab.set("search")} />
        <TabButton tab="library" active={tab() === "library"} label="Biblioteca" icon={icons.playlist} onPress={() => tab.set("library")} />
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
