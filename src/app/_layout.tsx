import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { PlantsProvider } from "../context/PlantsContext";
import { useAppTheme } from "../theme/theme";

export default function RootLayout() {
  const theme = useAppTheme();

  return (
    <PlantsProvider>
      <StatusBar style={theme.isDark ? "light" : "dark"} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: theme.colors.background },
          headerTintColor: theme.colors.text,
          headerTitleStyle: { fontWeight: "700" },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: theme.colors.background },
        }}
      >
        <Stack.Screen name="index" options={{ title: "My plants" }} />
        <Stack.Screen name="add" options={{ title: "Add a plant" }} />
        <Stack.Screen name="plant/[id]" options={{ title: "Plant details" }} />
      </Stack>
    </PlantsProvider>
  );
}
