import Ionicons from "@expo/vector-icons/build/Ionicons";
import { Stack } from "expo-router";
import { Platform, Pressable, View } from "react-native";
import { useIsDesktopWeb, webColumn } from "@/config/layout";
import { goBackOr } from "@/lib/navigation";

/** Modal stack layout with shared header configuration. */
export default function ModalLayout() {
  const isDesktop = useIsDesktopWeb();

  const stack = (
    <Stack
      screenOptions={{
        presentation: "modal",
        headerTitleAlign: "center",
      }}
    >
        <Stack.Screen 
            name="add-review" 
            options={{ 
                title: "Add Review",
                headerTitleStyle: { fontWeight: "bold", fontSize: 21 },
                headerLeft: () => (
                    <Pressable 
                        onPress={() => goBackOr("/(app)/(tabs)/feed")}
                        style={{ marginLeft: Platform.OS === "web" ? 16 : 0 }}
                        accessibilityLabel="Go back"
                    >
                        <Ionicons name="arrow-back" size={26} color="#A6192E" />
                    </Pressable>
                )
            }} 
        />
    </Stack>
  );

  if (!isDesktop) return stack;

  // On desktop web, show the form as a card on the page instead of a full-height panel.
  return (
    <View style={[{ flex: 1, marginVertical: 24, borderRadius: 12, overflow: "hidden", borderWidth: 1, borderColor: "#E5E7EB" }, webColumn]}>
      {stack}
    </View>
  );
}