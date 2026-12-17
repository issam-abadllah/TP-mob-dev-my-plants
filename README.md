# 🌱 Plant Diary

A small Expo / React Native application that keeps a diary of your plants: their photo, where they live, when they were last watered, and when they need water again.

This project was built for the **Mobile Development** final project (EPI Digital School, 3rd year Génie Logiciel).

- **Team:** _[add the names of the team members here]_
- **Demo video:** _[add the link to the 2–3 minute video here (unlisted YouTube or Google Drive)]_

## Screenshots

| My plants | Add a plant | Plant page |
| --- | --- | --- |
| ![My plants](docs/screenshots/home.jpeg) | ![Add a plant](docs/screenshots/add.jpeg) | ![Plant page](docs/screenshots/detail.jpeg) |

## Features

- **My plants** (home screen): the list of plants with their photo, name, place and a **Needs water** badge when it is time to water them. Plants that need water are sorted first (the most overdue at the top). A friendly message is shown when the diary is empty.
- **Add a plant**: name, place, watering frequency (every N days) and a photo taken with the **camera** (or chosen from the gallery). The form refuses an empty name, an empty place or an invalid frequency, with a clear message under each field.
- **Plant page** (`src/app/plant/[id].tsx`): the photo and all the details of the plant, a **Watered today** button that saves the current date, a **Share** button and a **Remove** button with a confirmation.
- **Persistence**: the plants are saved on the phone with **AsyncStorage** and loaded when the application starts, with a loading message.
- **Shared state**: a React **context** exposes the plants and the actions `addPlant`, `removePlant`, `waterPlant` and `getPlant`. Every update creates a new array instead of mutating the old one.
- **Camera permission**: if the camera (or gallery) permission is refused, a message is displayed and the application keeps working; a plant can still be saved without a photo.
- **Typed components**: `PlantCard`, `FormField`, `PrimaryButton`, `EmptyPlants` and `InfoRow`, all written with typed props.
- **Bonus**: plants sorted by thirst, automatic **dark mode** (follows the phone setting) and a custom green design.

## How "needs water" is computed

Each plant stores `lastWatered` as a timestamp in milliseconds (`Date.now()` when it is watered). A plant needs water when:

```ts
Date.now() - plant.lastWatered > plant.everyDays * 24 * 60 * 60 * 1000;
```

The helper functions live in `src/utils/plants.ts` (`needsWater`, `daysSinceWatered`, `daysUntilWatering`, `sortPlantsByThirst`, `wateringStatus`, `formatDate`).

## Data model

```ts
type Plant = {
  id: string;
  name: string;
  place: string;
  everyDays: number;
  lastWatered: number; // timestamp in ms
  photoUri: string | null;
};
```

The list is stored as JSON under the AsyncStorage key `@plant-diary/plants`.

## Project structure

```
src/
  app/                 # Expo Router screens
    _layout.tsx        # root Stack + PlantsProvider
    index.tsx          # My plants (home)
    add.tsx            # Add a plant
    plant/[id].tsx     # Plant page (dynamic route)
    +not-found.tsx
  components/          # reusable typed components
  context/             # PlantsContext (shared state + actions)
  storage/             # AsyncStorage read/write
  theme/               # light and dark themes
  types/               # Plant and NewPlant types
  utils/               # watering helpers
docs/screenshots/      # screenshots used in this README
```

## Installation

Requirements: Node.js 22 LTS (or 24 LTS), npm, and the Expo Go application on your phone (or an Android/iOS emulator).

```bash
# 1. install the dependencies
npm install

# 2. start the development server
npx expo start
```

Then:

- press **a** to open the Android emulator, **i** for the iOS simulator (macOS only), **w** for the browser, or
- scan the QR code with **Expo Go** on your phone.

The camera is best tested on a real phone. On the simulator, choose a photo from the gallery instead.

Useful commands:

```bash
npm run typecheck   # TypeScript check (tsc --noEmit)
npm run web         # start directly for web
npm run android     # start and open Android
```

## Homework checklist

| Requirement | Where it is done |
| --- | --- |
| Expo Router, 3 screens + dynamic `[id].tsx` | `src/app/_layout.tsx`, `index.tsx`, `add.tsx`, `plant/[id].tsx` |
| Context with at least two actions | `src/context/PlantsContext.tsx` |
| AsyncStorage + loading at start | `src/storage/plantStorage.ts`, `PlantsProvider`, loading view in `index.tsx` |
| Camera photo + permission refusal handled | `src/app/add.tsx` |
| Form validation with clear messages | `src/app/add.tsx` |
| Custom component with typed props | `src/components/*` |
| Empty list message | `src/components/EmptyPlants.tsx` |
| Bonus: sorted by thirst, dark mode | `src/utils/plants.ts`, `src/theme/theme.ts` |

## License

This project is for educational purposes.
