import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Plant } from "../types/plant";

const PLANTS_KEY = "@plant-diary/plants";

/** Reads the plants saved on the phone. Returns an empty list if nothing is stored. */
export async function loadPlants(): Promise<Plant[]> {
  try {
    const raw = await AsyncStorage.getItem(PLANTS_KEY);
    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    // Ignore corrupted entries instead of crashing the whole application.
    return parsed.filter(isPlant);
  } catch (error) {
    console.warn("Could not load the plants from the storage.", error);
    return [];
  }
}

/** Saves the whole list of plants as JSON on the phone. */
export async function savePlants(plants: Plant[]): Promise<void> {
  try {
    await AsyncStorage.setItem(PLANTS_KEY, JSON.stringify(plants));
  } catch (error) {
    console.warn("Could not save the plants to the storage.", error);
  }
}

function isPlant(value: unknown): value is Plant {
  if (typeof value !== "object" || value === null) return false;
  const plant = value as Record<string, unknown>;
  return (
    typeof plant.id === "string" &&
    typeof plant.name === "string" &&
    typeof plant.place === "string" &&
    typeof plant.everyDays === "number" &&
    typeof plant.lastWatered === "number" &&
    (typeof plant.photoUri === "string" || plant.photoUri === null)
  );
}
