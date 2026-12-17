import { useRouter } from "expo-router";
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { EmptyPlants } from "../components/EmptyPlants";
import { PlantCard } from "../components/PlantCard";
import { usePlants } from "../context/PlantsContext";
import { useAppTheme } from "../theme/theme";
import { needsWater, sortPlantsByThirst } from "../utils/plants";

export default function HomeScreen() {
  const { plants, isLoading } = usePlants();
  const theme = useAppTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  if (isLoading) {
    return (
      <View style={[styles.centered, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={[styles.loadingText, { color: theme.colors.textMuted }]}>
          Loading your plants…
        </Text>
      </View>
    );
  }

  // Bonus: plants that need water are displayed first.
  const sortedPlants = sortPlantsByThirst(plants);
  const thirstyCount = plants.filter((plant) => needsWater(plant)).length;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <FlatList
        data={sortedPlants}
        keyExtractor={(plant) => plant.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          plants.length > 0 ? (
            <View style={styles.headerBlock}>
              <Text style={[styles.heading, { color: theme.colors.text }]}>
                {plants.length} plant{plants.length > 1 ? "s" : ""} in your diary
              </Text>
              <Text
                style={[
                  styles.subheading,
                  { color: thirstyCount > 0 ? theme.colors.warning : theme.colors.textMuted },
                ]}
              >
                {thirstyCount > 0
                  ? `💧 ${thirstyCount} plant${thirstyCount > 1 ? "s need" : " needs"} water`
                  : "Everything is watered for now 🌱"}
              </Text>
            </View>
          ) : undefined
        }
        renderItem={({ item }) => (
          <PlantCard
            plant={item}
            onPress={(plant) =>
              router.push({ pathname: "/plant/[id]", params: { id: plant.id } })
            }
          />
        )}
        ListEmptyComponent={<EmptyPlants onAddPress={() => router.push("/add")} />}
      />

      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Add a plant"
        onPress={() => router.push("/add")}
        style={({ pressed }) => [
          styles.fab,
          {
            backgroundColor: theme.colors.primary,
            bottom: insets.bottom + 24,
            opacity: pressed ? 0.85 : 1,
            shadowColor: theme.colors.shadow,
          },
        ]}
      >
        <Text style={[styles.fabLabel, { color: theme.colors.primaryText }]}>＋ Add a plant</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  loadingText: {
    fontSize: 15,
  },
  listContent: {
    padding: 20,
    paddingBottom: 120,
    gap: 12,
  },
  headerBlock: {
    gap: 2,
    marginBottom: 6,
  },
  heading: {
    fontSize: 22,
    fontWeight: "800",
  },
  subheading: {
    fontSize: 14,
    fontWeight: "600",
  },
  fab: {
    position: "absolute",
    right: 20,
    borderRadius: 999,
    paddingVertical: 14,
    paddingHorizontal: 22,
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  fabLabel: {
    fontSize: 16,
    fontWeight: "800",
  },
});
