import { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
  Modal,
} from "react-native";
import Toast from "react-native-toast-message";

import { useAcceptBank } from "../../../features/bank/hooks/useAcceptBank";
import { useRejectBank } from "../../../features/bank/hooks/useRejectBank";
import { useShowBankRequests } from "../../../features/bank/hooks/useShowBankRequests";

type BankStatus = "approved" | "pending" | "rejected";

type BankRow = {
  _id: string;
  shopId: {
    _id: string;
    userId: {
      _id: string;
      email: string;
    };
    ShopName: string;
    shopNumber: string;
  };
  iban: string;
  bankName: string;
  name: string;
  status: BankStatus;
};

type BanksResponse = {
  data: BankRow[];
  page: number;
  totalPages: number;
  total: number;
};

function normalizeResponse(data: any): BanksResponse {
  return data?.msg ?? data;
}

function StatusBadge({ status }: { status: BankStatus }) {
  return (
    <View
      style={[
        styles.statusBadge,
        status === "approved"
          ? styles.approvedBadge
          : status === "pending"
          ? styles.pendingBadge
          : styles.rejectedBadge,
      ]}
    >
      <Text
        style={[
          styles.statusText,
          status === "approved"
            ? styles.approvedText
            : status === "pending"
            ? styles.pendingText
            : styles.rejectedText,
        ]}
      >
        {status}
      </Text>
    </View>
  );
}

function BankDetailsModal({
  open,
  onClose,
  bank,
}: {
  open: boolean;
  onClose: () => void;
  bank: BankRow | null;
}) {
  if (!bank) return null;

  return (
    <Modal visible={open} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.detailsModal}>
          <View style={styles.handle} />

          <View style={styles.modalHeader}>
            <View style={{ flex: 1 }}>
              <Text style={styles.smallTitle}>BANK REQUEST</Text>

              <Text numberOfLines={1} style={styles.modalTitle}>
                {bank.shopId?.ShopName || "Unknown Shop"}
              </Text>

              <Text numberOfLines={1} style={styles.modalSubtitle}>
                {bank.shopId?.userId?.email || "No email"}
              </Text>
            </View>

            <TouchableOpacity onPress={onClose}>
              <Text style={styles.close}>×</Text>
            </TouchableOpacity>
          </View>

          <StatusBadge status={bank.status} />

          <View style={styles.bankNameBox}>
            <Text style={styles.bankNameLabel}>Bank name</Text>
            <Text style={styles.bankNameLarge}>{bank.bankName}</Text>
          </View>

          <View style={styles.detailsCard}>
            <Text style={styles.label}>Request ID</Text>
            <Text style={styles.value}>{bank._id}</Text>

            <Text style={styles.label}>Shop name</Text>
            <Text style={styles.value}>
              {bank.shopId?.ShopName || "Not available"}
            </Text>

            <Text style={styles.label}>Shop phone</Text>
            <Text style={styles.value}>
              {bank.shopId?.shopNumber || "Not available"}
            </Text>

            <Text style={styles.label}>Trader email</Text>
            <Text style={styles.value}>
              {bank.shopId?.userId?.email || "Not available"}
            </Text>

            <Text style={styles.label}>Owner name</Text>
            <Text style={styles.value}>{bank.name}</Text>

            <Text style={styles.label}>Bank name</Text>
            <Text style={styles.value}>{bank.bankName}</Text>

            <Text style={styles.label}>IBAN</Text>
            <Text style={styles.value}>{bank.iban}</Text>

            <Text style={styles.label}>Status</Text>
            <StatusBadge status={bank.status} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

function BankCard({
  bank,
  onView,
  onAccept,
  onReject,
  isPending,
}: {
  bank: BankRow;
  onView: () => void;
  onAccept: () => void;
  onReject: () => void;
  isPending: boolean;
}) {
  return (
    <View style={styles.bankCard}>
      <View style={styles.bankTop}>
        <View style={{ flex: 1 }}>
          <Text style={styles.smallTitle}>BANK REQUEST</Text>

          <Text numberOfLines={1} style={styles.ownerName}>
            {bank.shopId?.ShopName || "Unknown Shop"}
          </Text>

          <Text numberOfLines={1} style={styles.bankName}>
            {bank.shopId?.userId?.email || "No email"}
          </Text>
        </View>

        <StatusBadge status={bank.status} />
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoLabel}>Shop Phone</Text>
        <Text numberOfLines={1} style={styles.infoValue}>
          {bank.shopId?.shopNumber || "Not available"}
        </Text>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoLabel}>Bank / Owner</Text>
        <Text numberOfLines={1} style={styles.infoValue}>
          {bank.bankName} - {bank.name}
        </Text>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoLabel}>IBAN</Text>
        <Text numberOfLines={2} style={styles.infoValue}>
          {bank.iban}
        </Text>
      </View>

      <Text numberOfLines={1} style={styles.requestIdText}>
        Request ID: {bank._id}
      </Text>

      <View style={styles.actionsRow}>
        <TouchableOpacity onPress={onView} style={styles.viewButton}>
          <Text style={styles.viewText}>View</Text>
        </TouchableOpacity>

        <TouchableOpacity
          disabled={isPending}
          onPress={onAccept}
          style={[styles.acceptButton, isPending && styles.disabledButton]}
        >
          <Text style={styles.actionText}>Accept</Text>
        </TouchableOpacity>

        <TouchableOpacity
          disabled={isPending}
          onPress={onReject}
          style={[styles.rejectButton, isPending && styles.disabledButton]}
        >
          <Text style={styles.actionText}>Reject</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function BanksList({
  rows,
  setRows,
}: {
  rows: BankRow[];
  setRows: React.Dispatch<React.SetStateAction<BankRow[]>>;
}) {
  const [open, setOpen] = useState(false);
  const [selectedBankId, setSelectedBankId] = useState<string | null>(null);

  const acceptMutation = useAcceptBank();
  const rejectMutation = useRejectBank();

  const selectedBank = rows.find((row) => row._id === selectedBankId) ?? null;

  const removeRow = (id: string) => {
    setRows((prev) => prev.filter((row) => row._id !== id));
  };

  const handleAccept = (id: string) => {
    acceptMutation.mutate(
      { _id: id },
      {
        onSuccess: (data: any) => {
          Toast.show({
            type: "success",
            text1: "Success",
            text2: data?.msg || "Bank request approved",
          });

          removeRow(id);
        },
        onError: (error: any) => {
          Toast.show({
            type: "error",
            text1: "Accept Failed",
            text2: error?.response?.data || "Something went wrong",
          });
        },
      }
    );
  };

  const handleReject = (id: string) => {
    rejectMutation.mutate(
      { _id: id },
      {
        onSuccess: (data: any) => {
          Toast.show({
            type: "success",
            text1: "Success",
            text2: data?.msg || "Bank request rejected",
          });

          removeRow(id);
        },
        onError: (error: any) => {
          Toast.show({
            type: "error",
            text1: "Reject Failed",
            text2: error?.response?.data || "Something went wrong",
          });
        },
      }
    );
  };

  if (rows.length === 0) {
    return (
      <View style={styles.emptyBox}>
        <Text style={styles.emptyText}>No bank requests found</Text>
      </View>
    );
  }

  return (
    <View style={styles.list}>
      {rows.map((row) => (
        <BankCard
          key={row._id}
          bank={row}
          onView={() => {
            setSelectedBankId(row._id);
            setOpen(true);
          }}
          onAccept={() => handleAccept(row._id)}
          onReject={() => handleReject(row._id)}
          isPending={acceptMutation.isPending || rejectMutation.isPending}
        />
      ))}

      <BankDetailsModal
        open={open}
        onClose={() => setOpen(false)}
        bank={selectedBank}
      />
    </View>
  );
}

export default function BanksManagementPage() {
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState<BankRow[]>([]);

  const { data, isLoading, isError, isFetching } = useShowBankRequests(page);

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
        <Text style={styles.mutedText}>Loading bank requests...</Text>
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
          <Text style={styles.title}>Banks Management</Text>
          <Text style={styles.subtitle}>
            Review bank requests and approve or reject them.
          </Text>
        </View>

        <View style={styles.content}>
          {isFetching && (
            <Text style={styles.mutedText}>Updating bank requests...</Text>
          )}

          <BanksList rows={rows} setRows={setRows} />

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
                  pageInfo.page >= pageInfo.totalPages &&
                    styles.disabledText,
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
  container: { flex: 1, backgroundColor: "#f7f5f2" },
  header: { paddingHorizontal: 20, paddingTop: 18, paddingBottom: 16 },
  title: { fontSize: 32, fontWeight: "900", color: "#18181b" },
  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: "#71717a",
    lineHeight: 22,
  },
  content: { paddingHorizontal: 14, paddingBottom: 30, gap: 14 },
  list: { gap: 12 },
  bankCard: {
    backgroundColor: "#ffffff",
    borderRadius: 26,
    padding: 16,
    borderWidth: 1,
    borderColor: "#eeeeee",
  },
  bankTop: {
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
  ownerName: {
    marginTop: 4,
    fontSize: 21,
    fontWeight: "900",
    color: "#18181b",
  },
  bankName: {
    marginTop: 5,
    fontSize: 13,
    color: "#71717a",
    fontWeight: "700",
  },
  modalSubtitle: {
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
  approvedBadge: { backgroundColor: "#dcfce7" },
  pendingBadge: { backgroundColor: "#fef3c7" },
  rejectedBadge: { backgroundColor: "#ffe4e6" },
  statusText: {
    fontSize: 11,
    fontWeight: "900",
    textTransform: "capitalize",
  },
  approvedText: { color: "#047857" },
  pendingText: { color: "#b45309" },
  rejectedText: { color: "#be123c" },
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
  requestIdText: {
    marginTop: 12,
    fontSize: 12,
    color: "#71717a",
    fontWeight: "700",
  },
  actionsRow: { flexDirection: "row", gap: 8, marginTop: 14 },
  viewButton: {
    flex: 1,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#18181b",
    justifyContent: "center",
    alignItems: "center",
  },
  viewText: { color: "#ffffff", fontWeight: "900" },
  acceptButton: {
    flex: 1,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#059669",
    justifyContent: "center",
    alignItems: "center",
  },
  rejectButton: {
    flex: 1,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#e11d48",
    justifyContent: "center",
    alignItems: "center",
  },
  actionText: { color: "#ffffff", fontWeight: "900" },
  disabledButton: { opacity: 0.6 },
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
  close: { fontSize: 34, color: "#71717a" },
  bankNameBox: {
    backgroundColor: "#18181b",
    borderRadius: 24,
    padding: 18,
    marginTop: 14,
    marginBottom: 16,
  },
  bankNameLabel: { color: "#d4d4d8", fontSize: 13, fontWeight: "700" },
  bankNameLarge: {
    marginTop: 8,
    color: "#ffffff",
    fontSize: 28,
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
  value: { fontSize: 14, color: "#18181b", fontWeight: "800" },
  pagination: {
    paddingVertical: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 30,
  },
  pageArrow: { fontSize: 38, color: "#18181b", fontWeight: "900" },
  disabledText: { opacity: 0.25 },
  pageText: { fontSize: 14, fontWeight: "900", color: "#52525b" },
  emptyBox: {
    backgroundColor: "#ffffff",
    borderRadius: 22,
    padding: 24,
    alignItems: "center",
  },
  emptyText: { color: "#71717a", fontWeight: "800" },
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