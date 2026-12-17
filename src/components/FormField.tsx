import { StyleSheet, Text, TextInput, View, type TextInputProps } from "react-native";
import { useAppTheme } from "../theme/theme";

type FormFieldProps = TextInputProps & {
  label: string;
  error?: string;
  hint?: string;
};

/** Label + text input + error message, reused by every form of the app. */
export function FormField({ label, error, hint, style, ...inputProps }: FormFieldProps) {
  const theme = useAppTheme();

  return (
    <View style={styles.wrapper}>
      <Text style={[styles.label, { color: theme.colors.text }]}>{label}</Text>
      <TextInput
        placeholderTextColor={theme.colors.textMuted}
        {...inputProps}
        style={[
          styles.input,
          {
            color: theme.colors.text,
            backgroundColor: theme.colors.surface,
            borderColor: error ? theme.colors.danger : theme.colors.border,
          },
          style,
        ]}
      />
      {error ? (
        <Text style={[styles.message, { color: theme.colors.danger }]}>{error}</Text>
      ) : hint ? (
        <Text style={[styles.message, { color: theme.colors.textMuted }]}>{hint}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
  },
  input: {
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
  },
  message: {
    fontSize: 13,
  },
});
