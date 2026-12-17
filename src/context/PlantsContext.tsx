import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { loadPlants, savePlants } from "../storage/plantStorage";
import type { NewPlant, Plant } from "../types/plant";

type PlantsContextValue = {
  plants: Plant[];
  isLoading: boolean;
  addPlant: (input: NewPlant) => Plant;
  removePlant: (id: string) => void;
  waterPlant: (id: string) => void;
  getPlant: (id: string) => Plant | undefined;
};

const PlantsContext = createContext<PlantsContextValue | null>(null);

function createId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function PlantsProvider({ children }: { children: ReactNode }) {
  const [plants, setPlants] = useState<Plant[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const hasLoaded = useRef(false);

  // Load the saved plants once, when the application starts.
  useEffect(() => {
    let isMounted = true;

    loadPlants().then((storedPlants) => {
      if (!isMounted) return;
      setPlants(storedPlants);
      setIsLoading(false);
      hasLoaded.current = true;
    });

    return () => {
      isMounted = false;
    };
  }, []);

  // Save after every change, but never before the first load finished.
  useEffect(() => {
    if (!hasLoaded.current) return;
    void savePlants(plants);
  }, [plants]);

  const addPlant = useCallback((input: NewPlant): Plant => {
    const plant: Plant = {
      id: createId(),
      name: input.name.trim(),
      place: input.place.trim(),
      everyDays: input.everyDays,
      lastWatered: Date.now(),
      photoUri: input.photoUri,
    };

    // New array instead of mutating the old one with push().
    setPlants((current) => [plant, ...current]);
    return plant;
  }, []);

  const removePlant = useCallback((id: string) => {
    setPlants((current) => current.filter((plant) => plant.id !== id));
  }, []);

  const waterPlant = useCallback((id: string) => {
    const now = Date.now();
    setPlants((current) =>
      current.map((plant) => (plant.id === id ? { ...plant, lastWatered: now } : plant)),
    );
  }, []);

  const getPlant = useCallback(
    (id: string) => plants.find((plant) => plant.id === id),
    [plants],
  );

  const value = useMemo<PlantsContextValue>(
    () => ({ plants, isLoading, addPlant, removePlant, waterPlant, getPlant }),
    [plants, isLoading, addPlant, removePlant, waterPlant, getPlant],
  );

  return <PlantsContext.Provider value={value}>{children}</PlantsContext.Provider>;
}

export function usePlants(): PlantsContextValue {
  const context = useContext(PlantsContext);
  if (!context) {
    throw new Error("usePlants must be used inside a <PlantsProvider>.");
  }
  return context;
}
