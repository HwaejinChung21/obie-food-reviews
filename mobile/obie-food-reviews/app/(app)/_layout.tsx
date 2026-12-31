import { Stack } from "expo-router";
import { Platform, View } from "react-native";
import { webColumn, useIsDesktopWeb, WEB_PAGE_BACKGROUND } from "@/config/layout";
import WebTopBar from "@/components/WebTopBar";

export default function RootLayout() {
  const isDesktop = useIsDesktopWeb();

  const stack = (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="(modals)" />
    </Stack>
  );

  if (Platform.OS !== "web") return stack;

  // Desktop web: full-width top bar; the tab bar also spans the page and screens cap their
  // own width (see the tabs and modals layouts). Narrow web: the whole app is one column.
  return (
    <View style={{ flex: 1, backgroundColor: WEB_PAGE_BACKGROUND }}>
      {isDesktop && <WebTopBar />}
      <View style={[{ flex: 1 }, !isDesktop && webColumn]}>{stack}</View>
    </View>
  );
}
