/**
 * A plant kept in the diary.
 * `lastWatered` is a timestamp in milliseconds (Date.now()).
 */
export type Plant = {
  id: string;
  name: string;
  place: string;
  everyDays: number;
  lastWatered: number;
  photoUri: string | null;
};

/** The fields collected by the "Add a plant" form. */
export type NewPlant = {
  name: string;
  place: string;
  everyDays: number;
  photoUri: string | null;
};
