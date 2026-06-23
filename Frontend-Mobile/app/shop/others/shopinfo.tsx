import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Image,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import Toast from "react-native-toast-message";

import { useAuth } from "../../../contexts/AuthProvider";

import { uploadImagesToBackend } from "../../../api/upload";
import { useGetShop } from "../../../features/shop/hooks/useGetShop";
import { useEditShop } from "../../../features/shop/hooks/useEditShop";

type StoreForm = {
  ShopName: string;
  logo: string;
  description: string;
  shopNumber: string;
};

const API_URL = process.env.EXPO_PUBLIC_API_URL;

const getImageUrl = (url?: string) => {
  if (!url) return "";
  return url.replace("http://localhost:5001", API_URL || "");
};

function InputField({
  label,
  value,
  onChange,
  placeholder,
  keyboardType = "default",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  keyboardType?: "default" | "phone-pad";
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
        style={styles.input}
      />
    </View>
  );
}

function TextareaField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  return (
    <View style={styles.textAreaGroup}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor="#9ca3af"
        multiline
        numberOfLines={5}
        textAlignVertical="top"
        scrollEnabled={true}
        style={styles.textAreaInput}
      />
    </View>
  );
}

export default function StoreSettingsPage() {
  const { storeID } = useAuth();

  const [logoFile, setLogoFile] =
    useState<ImagePicker.ImagePickerAsset | null>(null);

  const [form, setForm] = useState<StoreForm>({
    ShopName: "",
    logo: "",
    description: "",
    shopNumber: "",
  });

  const { data, isLoading, isError } = useGetShop(storeID || "");
  const { mutate, isPending } = useEditShop();

  useEffect(() => {
    if (data) {
      setForm({
        ShopName: data.ShopName || "",
        logo: data.logo || "",
        description: data.description || "",
        shopNumber: data.shopNumber || "",
      });
    }
  }, [data]);

  const pickLogo = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Toast.show({
        type: "error",
        text1: "Permission needed",
        text2: "Please allow access to your photos.",
      });
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      allowsMultipleSelection: false,
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });

    if (!result.canceled) {
      const asset = result.assets[0];

      setLogoFile(asset);

      setForm((prev) => ({
        ...prev,
        logo: asset.uri,
      }));
    }
  };

  const handleSave = async () => {
    if (!storeID) {
      Toast.show({
        type: "error",
        text1: "No store selected",
      });
      return;
    }

    try {
      let finalLogo = form.logo;

      if (logoFile) {
        const urls = await uploadImagesToBackend([logoFile]);
        finalLogo = urls[0];
      }

      mutate(
        {
          id: storeID,
          ShopName: form.ShopName,
          logo: finalLogo,
          description: form.description,
          shopNumber: form.shopNumber,
        },
        {
          onSuccess: (data: any) => {
            Toast.show({
              type: "success",
              text1: "Success",
              text2: String(data),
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
    } catch {
      Toast.show({
        type: "error",
        text1: "Upload Error",
        text2: "Failed to upload logo",
      });
    }
  };

  if (!storeID) {
    return (
      <SafeAreaView style={styles.centerScreen}>
        <Text style={styles.errorText}>No store selected</Text>
      </SafeAreaView>
    );
  }

  if (isLoading) {
    return (
      <SafeAreaView style={styles.centerScreen}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>Loading shop data...</Text>
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView style={styles.centerScreen}>
        <Text style={styles.errorText}>Error loading shop data</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
    style={{ flex: 1 }}
    behavior={Platform.OS === "ios" ? "padding" : "height"}
  >
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.title}>Shop Information</Text>
          <Text style={styles.subtitle}>
            Edit your store details and public information.
          </Text>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Edit Store Data</Text>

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
            label="Shop Name"
            value={form.ShopName}
            onChange={(value) =>
              setForm((prev) => ({ ...prev, ShopName: value }))
            }
            placeholder="Enter shop name"
          />

          <View style={styles.logoBox}>
            <Text style={styles.label}>Logo</Text>

            <View style={styles.logoRow}>
              <View style={styles.logoPreview}>
                {form.logo ? (
                  <Image
                    source={{ uri: getImageUrl(form.logo) }}
                    style={styles.logoImage}
                  />
                ) : (
                  <Text style={styles.noLogo}>No logo</Text>
                )}
              </View>

              <View style={styles.logoInfo}>
                <TouchableOpacity onPress={pickLogo} style={styles.logoButton}>
                  <Text style={styles.logoButtonText}>Change logo</Text>
                </TouchableOpacity>

                <Text style={styles.logoHint}>Upload logo from your device</Text>
              </View>
            </View>
          </View>

          <TextareaField
            label="Description"
            value={form.description}
            onChange={(value) =>
              setForm((prev) => ({ ...prev, description: value }))
            }
            placeholder="Enter description"
          />

          <InputField
            label="Shop Number"
            value={form.shopNumber}
            onChange={(value) =>
              setForm((prev) => ({ ...prev, shopNumber: value }))
            }
            placeholder="Enter shop number"
            keyboardType="phone-pad"
          />
        </View>
      </ScrollView>
      </KeyboardAvoidingView>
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