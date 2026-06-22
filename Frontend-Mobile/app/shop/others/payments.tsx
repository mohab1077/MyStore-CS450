import { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import Toast from "react-native-toast-message";

import { useAuth } from "../../../contexts/AuthProvider";
import { useGetPayments } from "../../../features/shop/hooks/useGetPayments";
import { useUpdatePayments } from "../../../features/shop/hooks/useUpdatePayments";


type PaymentMethod = "cash" | "stripe" | "moamalat" | "Lypay";

type PaymentItem = {
  id: PaymentMethod;
  label: string;
  image: string;
  enabled: boolean;
  bg: string;
};

const paymentOptions: PaymentItem[] = [
  {
    id: "cash",
    label: "Cash",
    image:
      "https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f4b5.png",
    enabled: false,
    bg: "#ecfdf5",
  },
  {
    id: "stripe",
    label: "Stripe",
    image: "https://cdn.simpleicons.org/stripe/635BFF",
    enabled: false,
    bg: "#f5f3ff",
  },
  {
    id: "moamalat",
    label: "Moamalat",
    image:
      "https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f3e6.png",
    enabled: false,
    bg: "#f0f9ff",
  },
  {
    id: "Lypay",
    label: "LyPay",
    image:
      "https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f4b3.png",
    enabled: false,
    bg: "#fffbeb",
  },
];

function PaymentCard({
  item,
  onToggle,
  isPending,
}: {
  item: PaymentItem;
  onToggle: (id: PaymentMethod) => void;
  isPending: boolean;
}) {
  return (
    <View style={styles.paymentCard}>
      <View style={styles.paymentLeft}>
        <View style={[styles.logoBox, { backgroundColor: item.bg }]}>
          <Image source={{ uri: item.image }} style={styles.logo} />
        </View>

        <View style={styles.paymentInfo}>
          <Text style={styles.paymentTitle}>{item.label}</Text>
          <Text style={styles.paymentSubtitle}>Payment method</Text>
        </View>
      </View>

      <TouchableOpacity
        disabled={isPending}
        onPress={() => onToggle(item.id)}
        style={[
          styles.statusButton,
          item.enabled ? styles.openButton : styles.closedButton,
          isPending && styles.disabledButton,
        ]}
      >
        <Text
          style={[
            styles.statusButtonText,
            item.enabled ? styles.openText : styles.closedText,
          ]}
        >
          {item.enabled ? "Open" : "Closed"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

export default function PaymentsMethodsComponent() {
  const { storeID } = useAuth();

  const { data, isLoading, isError, error } = useGetPayments(storeID ?? "");
  const { mutate: updatePayments, isPending } = useUpdatePayments();

  const [payments, setPayments] = useState<PaymentItem[]>(paymentOptions);

  useEffect(() => {
    const backendPayments: PaymentMethod[] = data ?? [];

    setPayments(
      paymentOptions.map((item) => ({
        ...item,
        enabled: backendPayments.includes(item.id),
      }))
    );
  }, [data]);

  const togglePayment = (id: PaymentMethod) => {
    if (!storeID) {
      Toast.show({
        type: "error",
        text1: "No store selected",
      });
      return;
    }

    const updatedPayments = payments.map((item) =>
      item.id === id ? { ...item, enabled: !item.enabled } : item
    );

    const activePayments = updatedPayments
      .filter((item) => item.enabled)
      .map((item) => item.id);

    updatePayments(
      {
        storeId: storeID,
        payments: activePayments,
      },
      {
        onSuccess: (res: any) => {
          Toast.show({
            type: "success",
            text1: "Success",
            text2: String(res || "Payments updated successfully"),
          });

          setPayments(updatedPayments);
        },

        onError: (error: any) => {
          Toast.show({
            type: "error",
            text1: "Update Failed",
            text2: error?.response?.data || "Failed to update payments",
          });
        },
      }
    );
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
        <Text style={styles.mutedText}>Loading payment methods...</Text>
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView style={styles.centerScreen}>
        <Text style={styles.errorText}>Error loading payment methods</Text>

        <Text style={styles.mutedText}>
          {error instanceof Error ? error.message : "Unknown error"}
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.pageHeader}>
          <Text style={styles.pageTitle}>Payment Methods</Text>
          <Text style={styles.pageSubtitle}>
            Enable or disable available store payment methods.
          </Text>
        </View>

        <View style={styles.content}>
          {payments.map((item) => (
            <PaymentCard
              key={item.id}
              item={item}
              onToggle={togglePayment}
              isPending={isPending}
            />
          ))}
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

  pageHeader: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 16,
  },

  pageTitle: {
    fontSize: 32,
    fontWeight: "900",
    color: "#18181b",
  },

  pageSubtitle: {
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

  paymentCard: {
    backgroundColor: "#ffffff",
    borderRadius: 26,
    padding: 16,
    borderWidth: 1,
    borderColor: "#eeeeee",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },

  paymentLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    flex: 1,
  },

  logoBox: {
    width: 64,
    height: 64,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },

  logo: {
    width: 38,
    height: 38,
    resizeMode: "contain",
  },

  paymentInfo: {
    flex: 1,
  },

  paymentTitle: {
    fontSize: 17,
    fontWeight: "900",
    color: "#18181b",
  },

  paymentSubtitle: {
    marginTop: 4,
    fontSize: 13,
    color: "#71717a",
    fontWeight: "600",
  },

  statusButton: {
    minWidth: 84,
    height: 40,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 14,
  },

  openButton: {
    backgroundColor: "#dcfce7",
  },

  closedButton: {
    backgroundColor: "#ffe4e6",
  },

  statusButtonText: {
    fontSize: 13,
    fontWeight: "900",
  },

  openText: {
    color: "#047857",
  },

  closedText: {
    color: "#be123c",
  },

  disabledButton: {
    opacity: 0.55,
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