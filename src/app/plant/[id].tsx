import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import {
  ActivityIndicator,
  Alert,
  Image,
  Platform,
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { PrimaryButton } from "../../components/PrimaryButton";
import { usePlants } from "../../context/PlantsContext";
import { useAppTheme } from "../../theme/theme";
import {
  daysSinceWatered,
  formatDate,
  needsWater,
  wateringStatus,
} from "../../utils/plants";

type InfoRowProps = {
  label: string;
  value: string;
  valueColor?: string;
};

function InfoRow({ label, value, valueColor }: InfoRowProps) {
  const theme = useAppTheme();
  return (
    <View style={[styles.infoRow, { borderBottomColor: theme.colors.border }]}>
      <Text style={[styles.infoLabel, { color: theme.colors.textMuted }]}>{label}</Text>
      <Text style={[styles.infoValue, { color: valueColor ?? theme.colors.text }]}>{value}</Text>
    </View>
  );
}

export default function PlantDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getPlant, isLoading, waterPlant, removePlant } = usePlants();
  const theme = useAppTheme();
  const router = useRouter();

  if (isLoading) {
    return (
      <View style={[styles.centered, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={{ color: theme.colors.textMuted }}>Loading your plants…</Text>
      </View>
    );
  }

  const plant = getPlant(id ?? "");

  if (!plant) {
    return (
      <View style={[styles.centered, { backgroundColor: theme.colors.background }]}>
        <Text style={styles.notFoundEmoji}>🥀</Text>
        <Text style={[styles.notFoundTitle, { color: theme.colors.text }]}>
          This plant does not exist anymore
        </Text>
        <PrimaryButton label="Back to my plants" onPress={() => router.replace("/")} />
      </View>
    );
  }

  const thirsty = needsWater(plant);
  const wateredToday = daysSinceWatered(plant) === 0;

  const handleShare = async () => {
    const message = `${plant.name} lives at ${plant.place}. It needs water every ${plant.everyDays} days. Last watered: ${formatDate(plant.lastWatered)}.`;
    try {
      if (Platform.OS === "web" && typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({ title: `${plant.name} · Plant Diary`, text: message });
      } else {
        await Share.share({ message, title: `${plant.name} · Plant Diary` });
      }
    } catch {
      // Sharing was cancelled or is not available: nothing to do.
    }
  };

  const handleRemove = () => {
    const confirmRemove = () => {
      removePlant(plant.id);
      router.back();
    };

    if (Platform.OS === "web") {
      if (globalThis.confirm?.(`Remove “${plant.name}” from your diary?`)) {
        confirmRemove();
      }
      return;
    }

    Alert.alert("Remove plant", `Remove “${plant.name}” from your diary?`, [
      { text: "Cancel", style: "cancel" },
      { text: "Remove", style: "destructive", onPress: confirmRemove },
    ]);
  };

  return (
    <ScrollView
      style={{ backgroundColor: theme.colors.background }}
      contentContainerStyle={styles.content}
    >
      <Stack.Screen options={{ title: plant.name }} />

      {plant.photoUri ? (
        <Image source={{ uri: plant.photoUri }} style={styles.hero} />
      ) : (
        <View style={[styles.hero, styles.heroPlaceholder, { backgroundColor: theme.colors.surfaceMuted }]}>
          <Text style={styles.heroEmoji}>🌿</Text>
        </View>
      )}

      <View style={styles.titleBlock}>
        <Text style={[styles.name, { color: theme.colors.text }]}>{plant.name}</Text>
        <Text style={[styles.place, { color: theme.colors.textMuted }]}>📍 {plant.place}</Text>
        <View
          style={[
            styles.statusPill,
            { backgroundColor: thirsty ? theme.colors.warningSoft : theme.colors.successSoft },
          ]}
        >
          <Text style={[styles.statusText, { color: thirsty ? theme.colors.warning : theme.colors.success }]}>
            {thirsty ? "💧 " : "🌱 "}
            {wateringStatus(plant)}
          </Text>
        </View>
      </View>

      <View style={[styles.infoCard, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
        <InfoRow label="Watering every" value={`${plant.everyDays} day${plant.everyDays > 1 ? "s" : ""}`} />
        <InfoRow label="Last watered" value={formatDate(plant.lastWatered)} />
        <InfoRow
          label="Watered"
          value={
            wateredToday
              ? "Today"
              : `${daysSinceWatered(plant)} day${daysSinceWatered(plant) > 1 ? "s" : ""} ago`
          }
        />
        <InfoRow
          label="Status"
          value={thirsty ? "Needs water" : "No water needed"}
          valueColor={thirsty ? theme.colors.warning : theme.colors.success}
        />
      </View>

      <View style={styles.actions}>
        <PrimaryButton label={wateredToday ? "Watered today ✓" : "Watered today"} icon="💧" onPress={() => waterPlant(plant.id)} />
        <PrimaryButton label="Share" icon="📤" variant="secondary" onPress={handleShare} />
        <PrimaryButton label="Remove" icon="🗑️" variant="danger" onPress={handleRemove} />
      </View>

      <Pressable onPress={() => router.back()} style={styles.backLink}>
        <Text style={[styles.backLinkText, { color: theme.colors.textMuted }]}>← Back to my plants</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    padding: 24,
  },
  notFoundEmoji: {
    fontSize: 48,
  },
  notFoundTitle: {
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 8,
  },
  content: {
    padding: 20,
    gap: 18,
    paddingBottom: 48,
  },
  hero: {
    width: "100%",
    height: 220,
    borderRadius: 20,
  },
  heroPlaceholder: {
    alignItems: "center",
    justifyContent: "center",
  },
  heroEmoji: {
    fontSize: 72,
  },
  titleBlock: {
    gap: 4,
  },
  name: {
    fontSize: 28,
    fontWeight: "800",
  },
  place: {
    fontSize: 15,
  },
  statusPill: {
    alignSelf: "flex-start",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginTop: 6,
  },
  statusText: {
    fontSize: 13,
    fontWeight: "700",
  },
  infoCard: {
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 16,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  infoLabel: {
    fontSize: 14,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: "700",
    flexShrink: 1,
    textAlign: "right",
  },
  actions: {
    gap: 10,
  },
  backLink: {
    alignSelf: "center",
    paddingVertical: 6,
  },
  backLinkText: {
    fontSize: 14,
  },
});
