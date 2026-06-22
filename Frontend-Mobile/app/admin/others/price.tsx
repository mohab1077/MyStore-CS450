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
import { useGetDollarPrice } from "../../../features/dollar/hooks/useGetDollarPrice";
import { useEditDollarPrice } from "../../../features/dollar/hooks/useEditDollarPrice";


type DollarPrice = {
  _id?: string;
  price: number;
  lastuptade: string;
};

function formatDate(value?: string) {
  if (!value) return "-";
  return new Date(value).toLocaleString();
}

export default function DollarPriceManagementPage() {
  const [price, setPrice] = useState("");

  const { data, isLoading, isError, isFetching } = useGetDollarPrice();
  const editMutation = useEditDollarPrice();

  useEffect(() => {
    if (data?.price !== undefined) {
      setPrice(String(data.price));
    }
  }, [data]);

  const handleSubmit = () => {
    const numericPrice = Number(price);

    if (!price.trim() || Number.isNaN(numericPrice) || numericPrice <= 0) {
      Toast.show({
        type: "error",
        text1: "Enter valid dollar price",
      });
      return;
    }

    editMutation.mutate(
      { price: numericPrice },
      {
        onSuccess: (data: any) => {
          Toast.show({
            type: "success",
            text1: "Success",
            text2: data?.msg || "Dollar price updated successfully",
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
        <Text style={styles.mutedText}>Loading dollar price...</Text>
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView style={styles.centerScreen}>
        <Text style={styles.errorText}>Something went wrong</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.title}>Dollar Price</Text>
          <Text style={styles.subtitle}>
            Manage the current dollar price used in the platform.
          </Text>
        </View>

        <View style={styles.content}>
          {isFetching && (
            <Text style={styles.mutedText}>Updating dollar price...</Text>
          )}

          <View style={styles.priceCard}>
            <Text style={styles.priceLabel}>Current dollar price</Text>

            <Text style={styles.priceValue}>{data?.price ?? 0}</Text>

            <View style={styles.lastUpdateBox}>
              <Text style={styles.infoLabel}>Last update</Text>
              <Text style={styles.infoValue}>
                {formatDate(data?.lastuptade)}
              </Text>
            </View>
          </View>

          <View style={styles.formCard}>
            <View style={styles.formHeader}>
              <Text style={styles.formTitle}>Edit dollar price</Text>
              <Text style={styles.formSubtitle}>
                Enter the new dollar price and save changes.
              </Text>
            </View>

            <Text style={styles.label}>New price</Text>

            <TextInput
              value={price}
              onChangeText={setPrice}
              placeholder="Enter price..."
              placeholderTextColor="#a1a1aa"
              keyboardType="numeric"
              style={styles.input}
            />

            <TouchableOpacity
              disabled={editMutation.isPending}
              onPress={handleSubmit}
              style={[
                styles.saveButton,
                editMutation.isPending && styles.disabledButton,
              ]}
            >
              {editMutation.isPending ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.saveText}>Save changes</Text>
              )}
            </TouchableOpacity>
          </View>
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

  header: {
    paddingHorizontal: 20,
    paddingTop: 18,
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

  content: {
    paddingHorizontal: 14,
    paddingBottom: 30,
    gap: 14,
  },

  priceCard: {
    backgroundColor: "#18181b",
    borderRadius: 26,
    padding: 20,
  },

  priceLabel: {
    color: "#d4d4d8",
    fontSize: 13,
    fontWeight: "700",
  },

  priceValue: {
    marginTop: 10,
    fontSize: 48,
    fontWeight: "900",
    color: "#ffffff",
  },

  lastUpdateBox: {
    marginTop: 18,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 18,
    padding: 14,
  },

  infoLabel: {
    fontSize: 12,
    color: "#d4d4d8",
    fontWeight: "700",
  },

  infoValue: {
    marginTop: 5,
    fontSize: 13,
    color: "#ffffff",
    fontWeight: "800",
  },

  formCard: {
    backgroundColor: "#ffffff",
    borderRadius: 26,
    padding: 18,
    borderWidth: 1,
    borderColor: "#eeeeee",
  },

  formHeader: {
    marginBottom: 18,
  },

  formTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#18181b",
  },

  formSubtitle: {
    marginTop: 6,
    fontSize: 13,
    color: "#71717a",
    lineHeight: 20,
    fontWeight: "600",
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
    backgroundColor: "#fafafa",
    paddingHorizontal: 14,
    fontSize: 15,
    color: "#18181b",
    fontWeight: "700",
  },

  saveButton: {
    marginTop: 18,
    height: 54,
    borderRadius: 16,
    backgroundColor: "#18181b",
    justifyContent: "center",
    alignItems: "center",
  },

  disabledButton: {
    opacity: 0.6,
  },

  saveText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "900",
  },

  centerScreen: {
    flex: 1,
    backgroundColor: "#f7f5f2",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  mutedText: {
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
});