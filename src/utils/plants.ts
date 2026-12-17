import type { Plant } from "../types/plant";

export const DAY_MS = 24 * 60 * 60 * 1000;

/** A plant needs water when more than `everyDays` days passed since the last watering. */
export function needsWater(plant: Plant, now: number = Date.now()): boolean {
  return now - plant.lastWatered > plant.everyDays * DAY_MS;
}

/** Number of whole days since the plant was last watered. */
export function daysSinceWatered(plant: Plant, now: number = Date.now()): number {
  return Math.max(0, Math.floor((now - plant.lastWatered) / DAY_MS));
}

/** Number of days left before the next watering (0 means it is due today). */
export function daysUntilWatering(plant: Plant, now: number = Date.now()): number {
  const dueAt = plant.lastWatered + plant.everyDays * DAY_MS;
  return Math.max(0, Math.ceil((dueAt - now) / DAY_MS));
}

/**
 * Plants that need water come first (the most overdue first),
 * then the others by name. Returns a new array: the original is never mutated.
 */
export function sortPlantsByThirst(plants: Plant[], now: number = Date.now()): Plant[] {
  return [...plants].sort((a, b) => {
    const aThirsty = needsWater(a, now) ? 0 : 1;
    const bThirsty = needsWater(b, now) ? 0 : 1;
    if (aThirsty !== bThirsty) return aThirsty - bThirsty;

    if (aThirsty === 0) {
      const aOverdue = now - (a.lastWatered + a.everyDays * DAY_MS);
      const bOverdue = now - (b.lastWatered + b.everyDays * DAY_MS);
      if (aOverdue !== bOverdue) return bOverdue - aOverdue;
    }

    return a.name.localeCompare(b.name);
  });
}

/** Short human readable status such as "Needs water · 2 days late". */
export function wateringStatus(plant: Plant, now: number = Date.now()): string {
  if (needsWater(plant, now)) {
    const late = Math.floor((now - plant.lastWatered) / DAY_MS) - plant.everyDays;
    return late <= 0 ? "Needs water today" : `Needs water · ${late} day${late > 1 ? "s" : ""} late`;
  }

  const inDays = daysUntilWatering(plant, now);
  return inDays === 0
    ? "Water today"
    : `Next watering in ${inDays} day${inDays > 1 ? "s" : ""}`;
}

/** Example: "12 Jan 2026". */
export function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
