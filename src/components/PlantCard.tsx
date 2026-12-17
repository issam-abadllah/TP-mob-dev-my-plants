import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useAppTheme } from "../theme/theme";
import type { Plant } from "../types/plant";
import { daysSinceWatered, needsWater } from "../utils/plants";

type PlantCardProps = {
  plant: Plant;
  onPress: (plant: Plant) => void;
};

/** One row of the home list: photo, name, place and watering state. */
export function PlantCard({ plant, onPress }: PlantCardProps) {
  const theme = useAppTheme();
  const thirsty = needsWater(plant);
  const days = daysSinceWatered(plant);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Open ${plant.name}`}
      onPress={() => onPress(plant)}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
          shadowColor: theme.colors.shadow,
          opacity: pressed ? 0.85 : 1,
        },
      ]}
    >
      {plant.photoUri ? (
        <Image source={{ uri: plant.photoUri }} style={styles.photo} />
      ) : (
        <View style={[styles.photo, styles.photoPlaceholder, { backgroundColor: theme.colors.surfaceMuted }]}>
          <Text style={styles.placeholderEmoji}>🌿</Text>
        </View>
      )}

      <View style={styles.body}>
        <Text numberOfLines={1} style={[styles.name, { color: theme.colors.text }]}>
          {plant.name}
        </Text>
        <Text numberOfLines={1} style={[styles.place, { color: theme.colors.textMuted }]}>
          📍 {plant.place}
        </Text>

        <View style={styles.metaRow}>
          <View
            style={[
              styles.badge,
              { backgroundColor: thirsty ? theme.colors.warningSoft : theme.colors.successSoft },
            ]}
          >
            <Text
              style={[styles.badgeText, { color: thirsty ? theme.colors.warning : theme.colors.success }]}
            >
              {thirsty ? "Needs water" : "Happy"}
            </Text>
          </View>
          <Text style={[styles.days, { color: theme.colors.textMuted }]}>
            {days === 0 ? "Watered today" : `Watered ${days} day${days > 1 ? "s" : ""} ago`}
          </Text>
        </View>
      </View>

      <Text style={[styles.chevron, { color: theme.colors.textMuted }]}>›</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 12,
    borderRadius: 18,
    borderWidth: 1,
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  photo: {
    width: 64,
    height: 64,
    borderRadius: 14,
  },
  photoPlaceholder: {
    alignItems: "center",
    justifyContent: "center",
  },
  placeholderEmoji: {
    fontSize: 30,
  },
  body: {
    flex: 1,
    gap: 3,
  },
  name: {
    fontSize: 17,
    fontWeight: "700",
  },
  place: {
    fontSize: 13,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 3,
    flexWrap: "wrap",
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "700",
  },
  days: {
    fontSize: 12,
  },
  chevron: {
    fontSize: 26,
    fontWeight: "300",
    paddingRight: 2,
  },
});
