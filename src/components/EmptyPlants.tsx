import { Pressable, StyleSheet, Text, View } from "react-native";
import { useAppTheme } from "../theme/theme";

type EmptyPlantsProps = {
  onAddPress: () => void;
};

/** Shown on the home screen when the diary has no plant yet. */
export function EmptyPlants({ onAddPress }: EmptyPlantsProps) {
  const theme = useAppTheme();

  return (
    <View style={[styles.card, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
      <Text style={styles.emoji}>🪴</Text>
      <Text style={[styles.title, { color: theme.colors.text }]}>No plants yet</Text>
      <Text style={[styles.message, { color: theme.colors.textMuted }]}>
        Your plant diary is empty. Add your first plant to remember when to water it.
      </Text>
      <Pressable
        accessibilityRole="button"
        onPress={onAddPress}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: theme.colors.primary, opacity: pressed ? 0.85 : 1 },
        ]}
      >
        <Text style={[styles.buttonLabel, { color: theme.colors.primaryText }]}>
          Add your first plant
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    gap: 8,
    padding: 28,
    borderRadius: 20,
    borderWidth: 1,
    marginTop: 24,
  },
  emoji: {
    fontSize: 48,
  },
  title: {
    fontSize: 20,
    fontWeight: "800",
  },
  message: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
  },
  button: {
    marginTop: 10,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  buttonLabel: {
    fontSize: 15,
    fontWeight: "700",
  },
});
