import Ionicons from "@expo/vector-icons/build/Ionicons";
import { Stack } from "expo-router";
import { Pressable } from "react-native";
import { goBackOr } from "@/lib/navigation";

/** Modal stack layout with shared header configuration. */
export default function ModalLayout() {
  return (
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
                    >
                        <Ionicons name="arrow-back" size={26} color="#A6192E" />
                    </Pressable>
                )
            }} 
        />
    </Stack>
  );
}