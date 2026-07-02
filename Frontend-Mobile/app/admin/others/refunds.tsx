import { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import Toast from "react-native-toast-message";
import { useGetRefund } from "../../../features/payments/hooks/usegetrefund";
import { useCompleteRefund } from "../../../features/payments/hooks/usecompleterefund";


type RefundStatus = "needRefund" | "refunded" | "paid" | "pending" | "failed";

type RefundRow = {
  _id: string;
  amount: number;
  currency?: string;
  status: RefundStatus;
  provider?: string;
  providerRef?: string;
  orderId: {
    _id?: string;
    orderNumber: number;
    customerId: {
      _id?: string;
      email: string;
      phone: string;
    };
  };
};

type RefundResponse = {
  data: RefundRow[];
  page: number;
  totalPages: number;
  total: number;
};

function normalizeResponse(data: any): RefundResponse {
  return data?.msg ?? data;
}

function formatMoney(amount: number, currency = "LYD") {
  return `${amount.toFixed(2)} ${currency}`;
}

function StatusBadge({ status }: { status: RefundStatus }) {
  return (
    <View
      style={[
        styles.statusBadge,
        status === "needRefund"
          ? styles.pendingBadge
          : status === "refunded"
          ? styles.approvedBadge
          : status === "failed"
          ? styles.rejectedBadge
          : styles.neutralBadge,
      ]}
    >
      <Text
        style={[
          styles.statusText,
          status === "needRefund"
            ? styles.pendingText
            : status === "refunded"
            ? styles.approvedText
            : status === "failed"
            ? styles.rejectedText
            : styles.neutralText,
        ]}
      >
        {status}
      </Text>
    </View>
  );
}

function RefundCard({
  refund,
  onComplete,
  isPending,
}: {
  refund: RefundRow;
  onComplete: () => void;
  isPending: boolean;
}) {
  return (
    <View style={styles.refundCard}>
      <View style={styles.cardTop}>
        <View style={{ flex: 1 }}>
          <Text style={styles.smallTitle}>REFUND REQUEST</Text>

          <Text numberOfLines={1} style={styles.orderTitle}>
            Order #{refund.orderId?.orderNumber ?? "N/A"}
          </Text>

          <Text numberOfLines={1} style={styles.customerEmail}>
            {refund.orderId?.customerId?.email || "No email"}
          </Text>
        </View>

        <StatusBadge status={refund.status} />
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoLabel}>Amount</Text>
        <Text style={styles.infoValue}>
          {formatMoney(refund.amount, refund.currency)}
        </Text>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoLabel}>Phone</Text>
        <Text style={styles.infoValue}>
          {refund.orderId?.customerId?.phone || "Not available"}
        </Text>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoLabel}>Payment ID</Text>
        <Text numberOfLines={2} style={styles.infoValue}>
          {refund._id}
        </Text>
      </View>

      <TouchableOpacity
        disabled={isPending}
        onPress={onComplete}
        style={[styles.completeButton, isPending && styles.disabledButton]}
      >
        <Text style={styles.completeText}>
          {isPending ? "Completing..." : "Complete Refund"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

export default function RefundManagementPage() {
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState<RefundRow[]>([]);

  const { data, isLoading, isError, isFetching } = useGetRefund(page);
  const completeRefund = useCompleteRefund();

  const normalized = normalizeResponse(data);

  useEffect(() => {
    if (normalized?.data) {
      setRows(normalized.data);
    }
  }, [data]);

  const pageInfo = {
    page: normalized?.page ?? 1,
    totalPages: normalized?.totalPages ?? 1,
    total: normalized?.total ?? 0,
  };

  const removeRow = (id: string) => {
    setRows((prev) => prev.filter((row) => row._id !== id));
  };

  const handleCompleteRefund = (id: string) => {
    completeRefund.mutate(
      { id },
      {
        onSuccess: (data: any) => {
          Toast.show({
            type: "success",
            text1: "Success",
            text2: data?.msg || "Refund completed successfully",
          });

          removeRow(id);
        },
        onError: (error: any) => {
          Toast.show({
            type: "error",
            text1: "Refund Failed",
            text2: error?.response?.data || "Failed to complete refund",
          });
        },
      }
    );
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.centerScreen}>
        <ActivityIndicator size="large" />
        <Text style={styles.mutedText}>Loading refund requests...</Text>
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
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Refund Management</Text>
          <Text style={styles.subtitle}>
            Review payments that need refund and mark them as completed.
          </Text>
        </View>

        <View style={styles.content}>
          {isFetching && (
            <Text style={styles.mutedText}>Updating refund requests...</Text>
          )}

          {rows.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>No refund requests found</Text>
            </View>
          ) : (
            <View style={styles.list}>
              {rows.map((row) => (
                <RefundCard
                  key={row._id}
                  refund={row}
                  onComplete={() => handleCompleteRefund(row._id)}
                  isPending={completeRefund.isPending}
                />
              ))}
            </View>
          )}

          <View style={styles.pagination}>
            <TouchableOpacity
              disabled={page <= 1}
              onPress={() => setPage((old) => Math.max(1, old - 1))}
            >
              <Text
                style={[styles.pageArrow, page <= 1 && styles.disabledText]}
              >
                ‹
              </Text>
            </TouchableOpacity>

            <Text style={styles.pageText}>
              {pageInfo.page} / {pageInfo.totalPages}
            </Text>

            <TouchableOpacity
              disabled={pageInfo.page >= pageInfo.totalPages}
              onPress={() => setPage((old) => old + 1)}
            >
              <Text
                style={[
                  styles.pageArrow,
                  pageInfo.page >= pageInfo.totalPages && styles.disabledText,
                ]}
              >
                ›
              </Text>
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

  list: {
    gap: 12,
  },

  refundCard: {
    backgroundColor: "#ffffff",
    borderRadius: 26,
    padding: 16,
    borderWidth: 1,
    borderColor: "#eeeeee",
  },

  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    alignItems: "flex-start",
  },

  smallTitle: {
    fontSize: 11,
    fontWeight: "900",
    color: "#a1a1aa",
    letterSpacing: 1,
  },

  orderTitle: {
    marginTop: 4,
    fontSize: 21,
    fontWeight: "900",
    color: "#18181b",
  },

  customerEmail: {
    marginTop: 5,
    fontSize: 13,
    color: "#71717a",
    fontWeight: "700",
  },

  statusBadge: {
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 7,
    alignSelf: "flex-start",
  },

  approvedBadge: {
    backgroundColor: "#dcfce7",
  },

  pendingBadge: {
    backgroundColor: "#fef3c7",
  },

  rejectedBadge: {
    backgroundColor: "#ffe4e6",
  },

  neutralBadge: {
    backgroundColor: "#f4f4f5",
  },

  statusText: {
    fontSize: 11,
    fontWeight: "900",
    textTransform: "capitalize",
  },

  approvedText: {
    color: "#047857",
  },

  pendingText: {
    color: "#b45309",
  },

  rejectedText: {
    color: "#be123c",
  },

  neutralText: {
    color: "#52525b",
  },

  infoBox: {
    backgroundColor: "#f7f5f2",
    borderRadius: 18,
    padding: 14,
    marginTop: 14,
  },

  infoLabel: {
    fontSize: 12,
    color: "#71717a",
    fontWeight: "700",
  },

  infoValue: {
    marginTop: 5,
    fontSize: 14,
    color: "#18181b",
    fontWeight: "900",
  },

  completeButton: {
    height: 46,
    borderRadius: 15,
    backgroundColor: "#18181b",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 14,
  },

  completeText: {
    color: "#ffffff",
    fontWeight: "900",
  },

  disabledButton: {
    opacity: 0.6,
  },

  pagination: {
    paddingVertical: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 30,
  },

  pageArrow: {
    fontSize: 38,
    color: "#18181b",
    fontWeight: "900",
  },

  disabledText: {
    opacity: 0.25,
  },

  pageText: {
    fontSize: 14,
    fontWeight: "900",
    color: "#52525b",
  },

  emptyBox: {
    backgroundColor: "#ffffff",
    borderRadius: 22,
    padding: 24,
    alignItems: "center",
  },

  emptyText: {
    color: "#71717a",
    fontWeight: "800",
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