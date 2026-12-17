import { Link, Stack } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { useAppTheme } from "../theme/theme";

export default function NotFoundScreen() {
  const theme = useAppTheme();

  return (
    <>
      <Stack.Screen options={{ title: "Oops!" }} />
      <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
        <Text style={styles.emoji}>🌵</Text>
        <Text style={[styles.title, { color: theme.colors.text }]}>This page does not exist.</Text>
        <Link href="/" style={[styles.link, { color: theme.colors.primary }]}>
          Go back to my plants
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    padding: 24,
  },
  emoji: {
    fontSize: 48,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
  },
  link: {
    fontSize: 15,
    fontWeight: "600",
    paddingVertical: 8,
  },
});
