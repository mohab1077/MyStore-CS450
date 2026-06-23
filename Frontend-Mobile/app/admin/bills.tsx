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
  Modal,
} from "react-native";
import Toast from "react-native-toast-message";
import { useUpdateBills } from "../../features/shop/hooks/useUpdateBills";
import { queryClient } from "../../api/queryClient";
import { useGetShopBills } from "../../features/shop/hooks/useGetALLShopBills";
import * as Clipboard from "expo-clipboard";
import { Ionicons } from "@expo/vector-icons";

const copyText = async (text: string) => {
  await Clipboard.setStringAsync(text);

  Toast.show({
    type: "success",
    text1: "Copied",
    text2: text,
  });
};

interface IBankInfo {
  iban: string;
  bankName: string;
  name: string;
  status: "approved" | "pending" | "rejected";
}

type BillRow = {
  _id: string;
  balance: number;
  lastCalculatedBalance: string;
  websiteId: string;
  ShopName: string;
  bankinfo: IBankInfo | null;
};

type BillsResponse = {
  data: BillRow[];
  page: number;
  totalPages: number;
  total: number;
};

function normalizeResponse(data: any): BillsResponse {
  return data?.msg ?? data;
}

function formatDate(value?: string) {
  if (!value) return "-";
  return new Date(value).toLocaleString();
}

function BillDetailsModal({
  open,
  onClose,
  bill,
}: {
  open: boolean;
  onClose: () => void;
  bill: BillRow | null;
}) {
  if (!bill) return null;

  return (
    <Modal visible={open} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.detailsModal}>
          <View style={styles.handle} />

          <View style={styles.modalHeader}>
            <View style={{ flex: 1 }}>
              <Text style={styles.smallTitle}>BILL DETAILS</Text>
              <Text numberOfLines={1} style={styles.modalTitle}>
                {bill.ShopName}
              </Text>
              <Text numberOfLines={1} style={styles.modalSub}>
                {bill.websiteId}
              </Text>
            </View>

            <TouchableOpacity onPress={onClose}>
              <Text style={styles.close}>×</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.balanceBoxLarge}>
            <Text style={styles.balanceLabel}>Current balance</Text>
            <Text style={styles.balanceValueLarge}>${bill.balance}</Text>
          </View>

          <View style={styles.detailsCard}>
            <Text style={styles.label}>Shop ID</Text>
            <Text style={styles.value}>{bill._id}</Text>

            <Text style={styles.label}>Shop name</Text>
            <Text style={styles.value}>{bill.ShopName}</Text>

            <Text style={styles.label}>Website ID</Text>
            <Text style={styles.value}>{bill.websiteId}</Text>

            <Text style={styles.label}>Balance</Text>
            <Text style={styles.value}>${bill.balance}</Text>

            <Text style={styles.label}>Last calculated</Text>
            <Text style={styles.value}>
              {formatDate(bill.lastCalculatedBalance)}
            </Text>
            <Text style={styles.label}>Bank Name</Text>
            <Text style={styles.value}>
              {bill.bankinfo?.bankName ?? "-"}
            </Text>

            <Text style={styles.label}>Account Name</Text>
            <Text style={styles.value}>
              {bill.bankinfo?.name ?? "-"}
            </Text>

            <Text style={styles.label}>IBAN</Text>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Text style={styles.value}>
                {bill.bankinfo?.iban ?? "-"}
              </Text>

              <TouchableOpacity
                onPress={() =>
                  bill.bankinfo?.iban &&
                  Clipboard.setStringAsync(bill.bankinfo.iban)
                }
              >
                <Ionicons name="copy-outline" size={20} color="#18181b" />
              </TouchableOpacity>
            </View>

            <Text style={styles.label}>Bank Status</Text>
            <Text style={styles.value}>
              {bill.bankinfo?.status ?? "-"}
            </Text>
          </View>
        </View>
      </View>
    </Modal>
  );
}

function BillCard({
  bill,
  amount,
  setAmount,
  onView,
  onUpdate,
  isPending,
}: {
  bill: BillRow;
  amount: string;
  setAmount: (value: string) => void;
  onView: () => void;
  onUpdate: () => void;
  isPending: boolean;
}) {
  return (
    <View style={styles.billCard}>
      <View style={styles.billTop}>
        <View style={{ flex: 1 }}>
          <Text style={styles.smallTitle}>SHOP BILL</Text>
          <Text numberOfLines={1} style={styles.shopName}>
            {bill.ShopName}
          </Text>
          <Text numberOfLines={1} style={styles.websiteId}>
            {bill.websiteId}
          </Text>
        </View>

        <View style={styles.balanceBadge}>
          <Text style={styles.balanceBadgeText}>${bill.balance}</Text>
        </View>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoLabel}>Last Calculated</Text>
        <Text style={styles.infoValue}>
          {formatDate(bill.lastCalculatedBalance)}
        </Text>
      </View>

      <View style={styles.updateRow}>
        <TextInput
          value={amount}
          onChangeText={setAmount}
          placeholder="Amount"
          placeholderTextColor="#a1a1aa"
          keyboardType="numeric"
          style={styles.amountInput}
        />

        <TouchableOpacity
          disabled={isPending}
          onPress={onUpdate}
          style={[styles.updateButton, isPending && styles.disabledButton]}
        >
          <Text style={styles.updateText}>Update</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={onView} style={styles.viewButton}>
        <Text style={styles.viewText}>View details</Text>
      </TouchableOpacity>
    </View>
  );
}

function BillsList({
  rows,
  setRows,
}: {
  rows: BillRow[];
  setRows: React.Dispatch<React.SetStateAction<BillRow[]>>;
}) {
  const [open, setOpen] = useState(false);
  const [selectedBillId, setSelectedBillId] = useState<string | null>(null);
  const [amounts, setAmounts] = useState<Record<string, string>>({});

  const updateMutation = useUpdateBills();

  const selectedBill = rows.find((row) => row._id === selectedBillId) ?? null;

  const openBill = (id: string) => {
    setSelectedBillId(id);
    setOpen(true);
  };

  const handleUpdate = (id: string) => {
    const amountValue = amounts[id];
    const amount = Number(amountValue);

    if (!amountValue || Number.isNaN(amount) || amount <= 0) {
      Toast.show({
        type: "error",
        text1: "Enter valid amount",
      });
      return;
    }

    updateMutation.mutate(
      { _id: id, amount },
      {
        onSuccess: (data: any) => {
          Toast.show({
            type: "success",
            text1: "Success",
            text2: String(data || "Bill updated successfully"),
          });

          queryClient.invalidateQueries({
            queryKey: ["admin", "shop-bills"],
          });

          setRows((prev) =>
            prev.map((row) =>
              row._id === id
                ? { ...row, balance: Math.max(row.balance - amount, 0) }
                : row
            )
          );

          setAmounts((prev) => ({ ...prev, [id]: "" }));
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

  if (rows.length === 0) {
    return (
      <View style={styles.emptyBox}>
        <Text style={styles.emptyText}>No bills found</Text>
      </View>
    );
  }

  return (
    <View style={styles.list}>
      {rows.map((row) => (
        <BillCard
          key={row._id}
          bill={row}
          amount={amounts[row._id] ?? ""}
          setAmount={(value) =>
            setAmounts((prev) => ({
              ...prev,
              [row._id]: value,
            }))
          }
          onView={() => openBill(row._id)}
          onUpdate={() => handleUpdate(row._id)}
          isPending={updateMutation.isPending}
        />
      ))}

      <BillDetailsModal
        open={open}
        onClose={() => setOpen(false)}
        bill={selectedBill}
      />
    </View>
  );
}

export default function BillsManagementPage() {
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState<BillRow[]>([]);

  const { data, isLoading, isError, isFetching } = useGetShopBills(page);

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

  if (isLoading) {
    return (
      <SafeAreaView style={styles.centerScreen}>
        <ActivityIndicator size="large" />
        <Text style={styles.mutedText}>Loading bills...</Text>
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
          <Text style={styles.title}>Bills Management</Text>
          <Text style={styles.subtitle}>
            Review store balances and update paid amounts.
          </Text>
        </View>

        <View style={styles.content}>
          {isFetching && <Text style={styles.mutedText}>Updating bills...</Text>}

          <BillsList rows={rows} setRows={setRows} />

          <View style={styles.pagination}>
            <TouchableOpacity
              disabled={page <= 1}
              onPress={() => setPage((old) => Math.max(1, old - 1))}
            >
              <Text style={[styles.pageArrow, page <= 1 && styles.disabledText]}>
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

  billCard: {
    backgroundColor: "#ffffff",
    borderRadius: 26,
    padding: 16,
    borderWidth: 1,
    borderColor: "#eeeeee",
  },

  billTop: {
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

  shopName: {
    marginTop: 4,
    fontSize: 22,
    fontWeight: "900",
    color: "#18181b",
  },

  websiteId: {
    marginTop: 4,
    fontSize: 13,
    color: "#71717a",
    fontWeight: "700",
  },

  balanceBadge: {
    backgroundColor: "#dcfce7",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },

  balanceBadgeText: {
    color: "#047857",
    fontWeight: "900",
    fontSize: 12,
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

  updateRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 14,
  },

  amountInput: {
    flex: 1,
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#d4d4d8",
    paddingHorizontal: 14,
    backgroundColor: "#fafafa",
    color: "#18181b",
    fontWeight: "700",
  },

  updateButton: {
    height: 48,
    paddingHorizontal: 18,
    borderRadius: 14,
    backgroundColor: "#18181b",
    justifyContent: "center",
    alignItems: "center",
  },

  disabledButton: {
    opacity: 0.6,
  },

  updateText: {
    color: "#ffffff",
    fontWeight: "900",
  },

  viewButton: {
    marginTop: 12,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#f4f4f5",
    justifyContent: "center",
    alignItems: "center",
  },

  viewText: {
    color: "#18181b",
    fontWeight: "900",
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "flex-end",
  },

  detailsModal: {
    maxHeight: "90%",
    backgroundColor: "#f7f5f2",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 18,
  },

  handle: {
    width: 46,
    height: 5,
    borderRadius: 999,
    backgroundColor: "#d4d4d8",
    alignSelf: "center",
    marginBottom: 16,
  },

  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    alignItems: "flex-start",
    marginBottom: 14,
  },

  modalTitle: {
    marginTop: 4,
    fontSize: 28,
    fontWeight: "900",
    color: "#18181b",
  },

  modalSub: {
    marginTop: 5,
    color: "#71717a",
    fontWeight: "700",
  },

  close: {
    fontSize: 34,
    color: "#71717a",
  },

  balanceBoxLarge: {
    backgroundColor: "#18181b",
    borderRadius: 24,
    padding: 18,
    marginBottom: 16,
  },

  balanceLabel: {
    color: "#d4d4d8",
    fontSize: 13,
    fontWeight: "700",
  },

  balanceValueLarge: {
    marginTop: 8,
    color: "#ffffff",
    fontSize: 36,
    fontWeight: "900",
  },

  detailsCard: {
    backgroundColor: "#ffffff",
    borderRadius: 22,
    padding: 16,
  },

  label: {
    fontSize: 12,
    color: "#71717a",
    fontWeight: "800",
    marginTop: 10,
    marginBottom: 7,
  },

  value: {
    fontSize: 14,
    color: "#18181b",
    fontWeight: "800",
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