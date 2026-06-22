import { useEffect, useState } from "react";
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
import { useGetInfo } from "../../../features/users/hooks/useGetInfo";
import { useEditInfo } from "../../../features/users/hooks/useEditInfo";



type FormState = {
  name: string;
  email: string;
  phone: string;
};

function InputField({
  label,
  value,
  onChange,
  placeholder = "",
  keyboardType = "default",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  keyboardType?: "default" | "email-address" | "phone-pad";
}) {
  return (
    <View style={styles.inputGroup}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor="#9ca3af"
        keyboardType={keyboardType}
        autoCapitalize={keyboardType === "email-address" ? "none" : "sentences"}
        style={styles.input}
      />
    </View>
  );
}

export default function EditUserInfoPage() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
  });

  const { data, isLoading, isError, error } = useGetInfo();
  const { mutate: editUserInfo, isPending } = useEditInfo();

  useEffect(() => {
    if (!data) return;

    setForm({
      name: data?.name ?? "",
      email: data?.email ?? "",
      phone: data?.phone ?? "",
    });
  }, [data]);

  const handleSave = () => {
    if (!form.name.trim()) {
      Toast.show({ type: "error", text1: "Name is required" });
      return;
    }

    if (!form.email.trim()) {
      Toast.show({ type: "error", text1: "Email is required" });
      return;
    }

    if (!form.phone.trim()) {
      Toast.show({ type: "error", text1: "Phone is required" });
      return;
    }

    editUserInfo(
      {
        name: form.name,
        email: form.email,
        phone: form.phone,
      },
      {
        onSuccess: (data: any) => {
          Toast.show({
            type: "success",
            text1: "Success",
            text2: String(data || "Profile updated successfully"),
          });
        },
        onError: (error: any) => {
          Toast.show({
            type: "error",
            text1: "Update Failed",
            text2: error?.response?.data || "Something went wrong",
          });
        },
      }
    );
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.centerScreen}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>Loading user information...</Text>
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView style={styles.centerScreen}>
        <Text style={styles.errorText}>Error loading user information</Text>
        <Text style={styles.loadingText}>
          {error instanceof Error ? error.message : "Unknown error"}
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.title}>Account Information</Text>
          <Text style={styles.subtitle}>
            Update your personal account details.
          </Text>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Edit Account Data</Text>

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

          <InputField
            label="Name"
            value={form.name}
            onChange={(value) =>
              setForm((prev) => ({
                ...prev,
                name: value,
              }))
            }
            placeholder="Enter your name"
          />

          <InputField
            label="Email"
            value={form.email}
            keyboardType="email-address"
            onChange={(value) =>
              setForm((prev) => ({
                ...prev,
                email: value,
              }))
            }
            placeholder="Enter your email"
          />

          <InputField
            label="Phone"
            value={form.phone}
            keyboardType="phone-pad"
            onChange={(value) =>
              setForm((prev) => ({
                ...prev,
                phone: value,
              }))
            }
            placeholder="Enter phone number"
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