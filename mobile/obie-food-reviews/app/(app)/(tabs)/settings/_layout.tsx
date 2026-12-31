import { Stack } from "expo-router";
import { useIsDesktopWeb } from "@/config/layout";

export default function SettingsLayout() {
  // On desktop web, page titles sit on the page background instead of a white bar
  // that would only span the content column.
  const isDesktop = useIsDesktopWeb();

  return (
    <Stack
      screenOptions={isDesktop ? {
        headerStyle: { backgroundColor: "transparent" },
        headerShadowVisible: false,
      } : undefined}
    >
      <Stack.Screen 
        name="index" 
        options={{ 
          headerShown: true,
          title: "Settings"
        }}
      />
      <Stack.Screen 
        name="edit-profile" 
        options={{ 
          headerShown: true,
          title: "Edit Profile",
          headerTintColor: "#A6192E",
          headerTitleStyle: {
            color: "#000000"
          },
        }}
      />
      <Stack.Screen
        name="my-reviews"
        options={{
            headerShown: true,
            title: "My Reviews",
            headerTintColor: "#A6192E",
            headerTitleStyle: {
            color: "#000000"
          },
        }}
        />
    </Stack>
  );
}