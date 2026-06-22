import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import Toast from "react-native-toast-message";
import { useChangePassword2 } from "../../../features/users/hooks/useChangePassword2";
// import { router } from "expo-router";



type FormState = {
  current: string;
  next: string;
  confirm: string;
};

function PasswordField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <View style={styles.inputGroup}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        value={value}
        onChangeText={onChange}
        secureTextEntry
        placeholderTextColor="#9ca3af"
        style={styles.input}
      />
    </View>
  );
}

export default function ChangePasswordPage() {
  const [form, setForm] = useState<FormState>({
    current: "",
    next: "",
    confirm: "",
  });

  const { mutate: changePassword, isPending } = useChangePassword2();

  const handleSave = () => {
    if (!form.current.trim()) {
      Toast.show({ type: "error", text1: "Current password is required" });
      return;
    }

    if (!form.next.trim()) {
      Toast.show({ type: "error", text1: "New password is required" });
      return;
    }

    if (!form.confirm.trim()) {
      Toast.show({ type: "error", text1: "Confirm password is required" });
      return;
    }

    if (form.next !== form.confirm) {
      Toast.show({ type: "error", text1: "New passwords do not match" });
      return;
    }

    changePassword(
      {
        oldpassword: form.current,
        password: form.next,
      },
      {
        onSuccess: (data: any) => {
          Toast.show({
            type: "success",
            text1: "Success",
            text2: String(data || "Password changed successfully"),
          });

          setForm({
            current: "",
            next: "",
            confirm: "",
          });
        },

        onError: (error: any) => {
          Toast.show({
            type: "error",
            text1: "Update Failed",
            text2: error?.response?.data || "Failed to change password",
          });
        },
      }
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.title}>Change Password</Text>
          <Text style={styles.subtitle}>
            Update your password regularly to keep your account secure.
          </Text>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Password Data</Text>

            <TouchableOpacity
              disabled={isPending}
              onPress={handleSave}
              style={[styles.saveButton, isPending && styles.disabledButton]}
            >
              {isPending ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.saveText}>Save</Text>
              )}
            </TouchableOpacity>
          </View>

          <PasswordField
            label="Current Password"
            value={form.current}
            onChange={(value) =>
              setForm((prev) => ({
                ...prev,
                current: value,
              }))
            }
          />

          <PasswordField
            label="New Password"
            value={form.next}
            onChange={(value) =>
              setForm((prev) => ({
                ...prev,
                next: value,
              }))
            }
          />

          <PasswordField
            label="Confirm New Password"
            value={form.confirm}
            onChange={(value) =>
              setForm((prev) => ({
                ...prev,
                confirm: value,
              }))
            }
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f5f2",
  },

  content: {
    padding: 14,
    paddingBottom: 30,
  },

  header: {
    paddingHorizontal: 6,
    paddingTop: 10,
    paddingBottom: 16,
  },

  title: {
    fontSize: 32,
    fontWeight: "900",
    color: "#18181b",
  },

  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: "#71717a",
    lineHeight: 22,
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 26,
    padding: 16,
    borderWidth: 1,
    borderColor: "#eeeeee",
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: "#18181b",
  },

  saveButton: {
    backgroundColor: "#18181b",
    paddingHorizontal: 18,
    height: 42,
    borderRadius: 999,
    justifyContent: "center",
    alignItems: "center",
  },

  disabledButton: {
    opacity: 0.6,
  },

  saveText: {
    color: "#ffffff",
    fontWeight: "900",
  },

  inputGroup: {
    marginBottom: 16,
  },

  label: {
    fontSize: 14,
    fontWeight: "800",
    color: "#3f3f46",
    marginBottom: 8,
  },

  input: {
    height: 54,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#d4d4d8",
    backgroundColor: "#ffffff",
    paddingHorizontal: 16,
    fontSize: 15,
    color: "#111827",
  },

  textArea: {
    minHeight: 110,
    paddingTop: 14,
  },

  logoBox: {
    marginBottom: 16,
  },

  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: "#fafafa",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#e4e4e7",
    padding: 12,
  },

  logoPreview: {
    width: 72,
    height: 72,
    borderRadius: 18,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e4e4e7",
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },

  logoImage: {
    width: "100%",
    height: "100%",
  },

  noLogo: {
    fontSize: 11,
    color: "#a1a1aa",
    fontWeight: "700",
  },

  logoInfo: {
    flex: 1,
  },

  logoButton: {
    alignSelf: "flex-start",
    borderWidth: 1,
    borderColor: "#d4d4d8",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 9,
    backgroundColor: "#ffffff",
  },

  logoButtonText: {
    fontSize: 13,
    fontWeight: "900",
    color: "#18181b",
  },

  logoHint: {
    marginTop: 6,
    fontSize: 12,
    color: "#71717a",
    fontWeight: "600",
  },

  centerScreen: {
    flex: 1,
    backgroundColor: "#f7f5f2",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  loadingText: {
    marginTop: 10,
    color: "#71717a",
    fontWeight: "700",
    textAlign: "center",
  },

  errorText: {
    color: "#dc2626",
    fontWeight: "900",
    textAlign: "center",
  },

  textAreaGroup: {
  marginBottom: 22,
},

textAreaInput: {
  minHeight: 130,
  borderRadius: 16,
  borderWidth: 1,
  borderColor: "#d4d4d8",
  backgroundColor: "#ffffff",
  paddingHorizontal: 16,
  paddingTop: 14,
  paddingBottom: 14,
  fontSize: 15,
  color: "#111827",
  textAlignVertical: "top",
},
});