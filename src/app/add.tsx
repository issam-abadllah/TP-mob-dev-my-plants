import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { FormField } from "../components/FormField";
import { PrimaryButton } from "../components/PrimaryButton";
import { usePlants } from "../context/PlantsContext";
import { useAppTheme } from "../theme/theme";

type FormErrors = {
  name?: string;
  place?: string;
  everyDays?: string;
};

export default function AddPlantScreen() {
  const { addPlant } = usePlants();
  const theme = useAppTheme();
  const router = useRouter();

  const [name, setName] = useState("");
  const [place, setPlace] = useState("");
  const [everyDays, setEveryDays] = useState("7");
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [photoMessage, setPhotoMessage] = useState<string | null>(null);

  const takePhoto = async () => {
    setPhotoMessage(null);
    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();
      if (!permission.granted) {
        // The user refused: show a message, but the application keeps working.
        setPhotoMessage(
          "Camera access was refused. You can still add the plant without a photo, or choose one from the gallery.",
        );
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.6,
      });

      if (!result.canceled && result.assets[0]) {
        setPhotoUri(result.assets[0].uri);
      }
    } catch (error) {
      console.warn("Could not open the camera.", error);
      setPhotoMessage("The camera is not available here. You can choose a photo from the gallery instead.");
    }
  };

  const pickFromGallery = async () => {
    setPhotoMessage(null);
    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        setPhotoMessage("Gallery access was refused. You can take a photo with the camera instead.");
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.6,
      });

      if (!result.canceled && result.assets[0]) {
        setPhotoUri(result.assets[0].uri);
      }
    } catch (error) {
      console.warn("Could not open the gallery.", error);
      setPhotoMessage("The gallery is not available here. You can take a photo with the camera instead.");
    }
  };

  const submit = () => {
    const nextErrors: FormErrors = {};
    const days = Number(everyDays.replace(",", "."));

    if (!name.trim()) {
      nextErrors.name = "Please give your plant a name.";
    }
    if (!place.trim()) {
      nextErrors.place = "Please say where the plant lives (for example “Bedroom window”).";
    }
    if (!everyDays.trim() || !Number.isFinite(days) || days <= 0) {
      nextErrors.everyDays = "Watering frequency must be a number of days greater than 0.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    addPlant({
      name,
      place,
      everyDays: Math.max(1, Math.round(days)),
      photoUri,
    });
    router.back();
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <FormField
          label="Name"
          placeholder="For example: Monstera"
          value={name}
          onChangeText={(value) => {
            setName(value);
            if (errors.name) setErrors((current) => ({ ...current, name: undefined }));
          }}
          error={errors.name}
          maxLength={60}
          autoCapitalize="words"
        />

        <FormField
          label="Place"
          placeholder="For example: Bedroom window"
          value={place}
          onChangeText={(value) => {
            setPlace(value);
            if (errors.place) setErrors((current) => ({ ...current, place: undefined }));
          }}
          error={errors.place}
          maxLength={80}
        />

        <FormField
          label="Watering frequency (in days)"
          placeholder="7"
          value={everyDays}
          onChangeText={(value) => {
            setEveryDays(value);
            if (errors.everyDays) setErrors((current) => ({ ...current, everyDays: undefined }));
          }}
          error={errors.everyDays}
          hint="Your plant needs water every N days."
          keyboardType="number-pad"
          maxLength={3}
        />

        <View style={styles.photoSection}>
          <Text style={[styles.photoLabel, { color: theme.colors.text }]}>Photo</Text>

          <View
            style={[
              styles.photoBox,
              { backgroundColor: theme.colors.surface, borderColor: theme.colors.border },
            ]}
          >
            {photoUri ? (
              <Image source={{ uri: photoUri }} style={styles.photoPreview} />
            ) : (
              <View style={styles.photoPlaceholder}>
                <Text style={styles.photoEmoji}>📷</Text>
                <Text style={{ color: theme.colors.textMuted }}>No photo yet</Text>
              </View>
            )}

            <View style={styles.photoActions}>
              <PrimaryButton label="Take a photo" icon="📸" variant="secondary" onPress={takePhoto} />
              <PrimaryButton label="Choose from gallery" icon="🖼️" variant="secondary" onPress={pickFromGallery} />
              {photoUri ? (
                <PrimaryButton label="Remove photo" variant="danger" onPress={() => setPhotoUri(null)} />
              ) : null}
            </View>
          </View>

          {photoMessage ? (
            <View style={[styles.notice, { backgroundColor: theme.colors.warningSoft }]}>
              <Text style={{ color: theme.colors.warning, lineHeight: 19 }}>{photoMessage}</Text>
            </View>
          ) : null}
        </View>

        <PrimaryButton label="Save plant" icon="🌱" onPress={submit} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    gap: 18,
    paddingBottom: 48,
  },
  photoSection: {
    gap: 8,
  },
  photoLabel: {
    fontSize: 14,
    fontWeight: "600",
  },
  photoBox: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 14,
    gap: 12,
  },
  photoPreview: {
    width: "100%",
    height: 180,
    borderRadius: 12,
  },
  photoPlaceholder: {
    height: 120,
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  photoEmoji: {
    fontSize: 36,
  },
  photoActions: {
    gap: 8,
  },
  notice: {
    borderRadius: 12,
    padding: 12,
  },
});
