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
import { useQueryClient } from "@tanstack/react-query";
import { useCreateShop } from "../../../features/shop/hooks/useCreateShop";
import { router } from "expo-router";



type StoreForm = {
  ShopName: string;
  shopNumber: string;
  ShopId: string;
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
        keyboardType={keyboardType}
        placeholderTextColor="#9ca3af"
        style={styles.input}
      />
    </View>
  );
}

export default function CreateShop() {
  const [form, setForm] = useState<StoreForm>({
    ShopName: "",
    shopNumber: "",
    ShopId: "",
  });

  const { mutate, isPending } = useCreateShop();
  const queryClient = useQueryClient();

  const disabled =
    isPending ||
    !form.ShopName.trim() ||
    !form.shopNumber.trim() ||
    !form.ShopId.trim();

  const handleSave = () => {
    mutate(
      {
        websiteId: form.ShopId,
        ShopName: form.ShopName,
        shopNumber: form.shopNumber,
      },
      {
        onSuccess: async (data: any) => {
          Toast.show({
            type: "success",
            text1: "Success",
            text2: String(data),
          });

          await queryClient.invalidateQueries({ queryKey: ["my-shops"] });
          await queryClient.refetchQueries({ queryKey: ["my-shops"] });

          router.dismissAll();
          router.replace("trader/selectshop");
        },

        onError: (error: any) => {
          Toast.show({
            type: "error",
            text1: "Create Shop Error",
            text2: error?.response?.data || "Something went wrong",
          });
        },
      }
    );

    console.log("UPDATE PAYLOAD:", form);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          <View style={styles.iconBox}>
            <Text style={styles.iconText}>🏪</Text>
          </View>

          <Text style={styles.title}>Create Store</Text>

          <Text style={styles.subtitle}>
            Fill in your store information to create a new shop.
          </Text>

          <View style={styles.form}>
            <InputField
              label="Shop Name"
              value={form.ShopName}
              onChange={(value) =>
                setForm((prev) => ({ ...prev, ShopName: value }))
              }
              placeholder="Enter shop name"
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

            <InputField
              label="Shop Id"
              value={form.ShopId}
              onChange={(value) =>
                setForm((prev) => ({ ...prev, ShopId: value }))
              }
              placeholder="Enter shop Id"
            />
          </View>

          <TouchableOpacity
            disabled={disabled}
            onPress={handleSave}
            activeOpacity={0.85}
            style={[styles.button, disabled && styles.buttonDisabled]}
          >
            {isPending ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text
                style={[
                  styles.buttonText,
                  disabled && styles.buttonTextDisabled,
                ]}
              >
                Create New Shop
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7fb",
  },

  content: {
    flexGrow: 1,
    padding: 20,
    justifyContent: "center",
  },

  card: {
    width: "100%",
    backgroundColor: "#ffffff",
    borderRadius: 30,
    padding: 22,
    borderWidth: 1,
    borderColor: "#e4e4e7",
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 5,
  },

  iconBox: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#f4f4f5",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  iconText: {
    fontSize: 34,
  },

  title: {
    fontSize: 30,
    fontWeight: "900",
    color: "#18181b",
  },

  subtitle: {
    marginTop: 8,
    fontSize: 14,
    lineHeight: 22,
    color: "#71717a",
    marginBottom: 26,
  },

  form: {
    gap: 16,
  },

  inputGroup: {
    gap: 8,
  },

  label: {
    fontSize: 14,
    fontWeight: "800",
    color: "#3f3f46",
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

  button: {
    marginTop: 28,
    height: 56,
    borderRadius: 16,
    backgroundColor: "#18181b",
    justifyContent: "center",
    alignItems: "center",
  },

  buttonDisabled: {
    backgroundColor: "#e4e4e7",
  },

  buttonText: {
    fontSize: 16,
    fontWeight: "900",
    color: "#ffffff",
  },

  buttonTextDisabled: {
    color: "#a1a1aa",
  },
});