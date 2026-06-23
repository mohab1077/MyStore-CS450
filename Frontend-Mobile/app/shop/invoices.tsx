import { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
  Modal,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import Toast from "react-native-toast-message";
import { useAuth } from "../../contexts/AuthProvider";
import { useGetBank } from "../../features/bank/hooks/useGetBank";
import { useCreateBank } from "../../features/bank/hooks/useCreateBank";
import { useGetTraderInvoices } from "../../features/invoices/hooks/useGetTraderInvoices";
import { useGetBalance } from "../../features/shop/hooks/useGetBalance";



type InvoiceRow = {
  _id: string;
  invoiceNumber: string;
  amountPaid: number;
  date: string;
};

type PageInfo = {
  page: number;
  totalPages: number;
  totalItems: number;
};

type BankStatus = "approved" | "pending" | "rejected";

type BankData = {
  iban: string;
  bankName: string;
  name: string;
  status: BankStatus;
};

function StatusBadge({ status }: { status: BankStatus }) {
  return (
    <View
      style={[
        styles.statusBadge,
        status === "approved"
          ? styles.approved
          : status === "pending"
          ? styles.pending
          : styles.rejected,
      ]}
    >
      <Text style={styles.statusText}>{status}</Text>
    </View>
  );
}

function BankInfoModal({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const { storeID } = useAuth();

  const { data, isLoading } = useGetBank(storeID || "");
  const { mutate, isPending } = useCreateBank();

  const bankInfo = data as BankData | null | undefined;

  const [form, setForm] = useState({
    iban: "",
    bankName: "",
    name: "",
  });

  useEffect(() => {
    if (bankInfo) {
      setForm({
        iban: bankInfo.iban || "",
        bankName: bankInfo.bankName || "",
        name: bankInfo.name || "",
      });
    }
  }, [bankInfo]);

  const handleSave = () => {
    if (!storeID) {
      Toast.show({
        type: "error",
        text1: "No store selected",
      });
      return;
    }

    mutate(
      {
        storeId: storeID,
        iban: form.iban,
        bankName: form.bankName,
        name: form.name,
      },
      {
        onSuccess: (res: any) => {
          Toast.show({
            type: "success",
            text1: "Success",
            text2: String(res || "Bank information saved"),
          });

          setOpen(false);
        },

        onError: (error: any) => {
          Toast.show({
            type: "error",
            text1: "Bank Error",
            text2: error?.response?.data || "Something went wrong",
          });
        },
      }
    );
  };

  const status = bankInfo?.status || "pending";

  return (
    <Modal visible={open} animationType="slide" transparent>
      <KeyboardAvoidingView
    style={{ flex: 1 }}
    behavior={Platform.OS === "ios" ? "padding" : "height"}
  >
      <View style={styles.overlay}>
        <View style={styles.bankModal}>
          <View style={styles.handle} />

          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Bank Information</Text>

            <TouchableOpacity onPress={() => setOpen(false)}>
              <Text style={styles.close}>×</Text>
            </TouchableOpacity>
          </View>

          {isLoading ? (
            <View style={styles.loadingBox}>
              <ActivityIndicator />
              <Text style={styles.mutedText}>Loading bank information...</Text>
            </View>
          ) : (
            <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
              <Text style={styles.label}>Account Name</Text>
              <TextInput
                value={form.name}
                onChangeText={(value) =>
                  setForm((prev) => ({ ...prev, name: value }))
                }
                placeholder="Account name"
                style={styles.input}
              />

              <Text style={styles.label}>Bank Name</Text>
              <TextInput
                value={form.bankName}
                onChangeText={(value) =>
                  setForm((prev) => ({ ...prev, bankName: value }))
                }
                placeholder="Bank name"
                style={styles.input}
              />

              <Text style={styles.label}>IBAN</Text>
              <TextInput
                value={form.iban}
                onChangeText={(value) =>
                  setForm((prev) => ({ ...prev, iban: value }))
                }
                placeholder="IBAN"
                autoCapitalize="characters"
                style={styles.input}
              />

              <Text style={styles.label}>Status</Text>
              <StatusBadge status={status} />

              <TouchableOpacity
                disabled={isPending}
                onPress={handleSave}
                style={[styles.saveButton, isPending && styles.disabledButton]}
              >
                {isPending ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.saveText}>Save Changes</Text>
                )}
              </TouchableOpacity>
            </ScrollView>
          )}
        </View>
      </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

function BalanceCard({ availableBalance }: { availableBalance: number }) {
  return (
    <View style={styles.balanceCard}>
      <Text style={styles.balanceLabel}>Available Balance</Text>
      <Text style={styles.balanceValue}>${availableBalance.toFixed(2)}</Text>
      <Text style={styles.balanceDesc}>
        💰 Review paid invoices and current trader balance
      </Text>
    </View>
  );
}

function InvoiceDetailsModal({
  open,
  setOpen,
  invoice,
}: {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  invoice: InvoiceRow | null;
}) {
  if (!invoice) return null;

  return (
    <Modal visible={open} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.detailsModal}>
          <View style={styles.handle} />

          <View style={styles.modalHeader}>
            <View>
              <Text style={styles.smallTitle}>INVOICE DETAILS</Text>
              <Text style={styles.invoiceBig}>{invoice.invoiceNumber}</Text>
            </View>

            <TouchableOpacity onPress={() => setOpen(false)}>
              <Text style={styles.close}>×</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.paidBadge}>
            <Text style={styles.paidText}>paid</Text>
          </View>

          <View style={styles.detailsCard}>
            <Text style={styles.label}>Invoice Number</Text>
            <Text style={styles.value}>{invoice.invoiceNumber}</Text>

            <Text style={styles.label}>Amount Paid</Text>
            <Text style={styles.value}>${invoice.amountPaid.toFixed(2)}</Text>

            <Text style={styles.label}>Date</Text>
            <Text style={styles.value}>{invoice.date}</Text>
          </View>

          <View style={styles.summaryBox}>
            <Text style={styles.summaryTitle}>Summary</Text>
            <Text style={styles.summaryText}>
              This invoice has been successfully paid and added to your trader
              balance records.
            </Text>
          </View>
        </View>
      </View>
    </Modal>
  );
}

function InvoiceCard({
  invoice,
  onPress,
}: {
  invoice: InvoiceRow;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity activeOpacity={0.85} onPress={onPress} style={styles.invoiceCard}>
      <View style={styles.invoiceTop}>
        <View style={{ flex: 1 }}>
          <Text style={styles.smallTitle}>INVOICE</Text>
          <Text numberOfLines={1} style={styles.invoiceNumber}>
            {invoice.invoiceNumber}
          </Text>
        </View>

        <View style={styles.paidBadgeSmall}>
          <Text style={styles.paidText}>paid</Text>
        </View>
      </View>

      <View style={styles.amountBox}>
        <Text style={styles.amountLabel}>Amount Paid</Text>
        <Text style={styles.amountValue}>${invoice.amountPaid.toFixed(2)}</Text>
      </View>

      <Text style={styles.dateText}>📅 {invoice.date}</Text>

      <TouchableOpacity onPress={onPress} style={styles.viewButton}>
        <Text style={styles.viewText}>View details</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

function InvoicesList({
  invoices,
  pageInfo,
  onPageChange,
}: {
  invoices: InvoiceRow[];
  pageInfo: PageInfo;
  onPageChange: (page: number) => void;
}) {
  const [open, setOpen] = useState(false);
  const [selectedInvoiceId, setSelectedInvoiceId] = useState<string | null>(
    null
  );

  const selectedInvoice = useMemo(
    () => invoices.find((item) => item._id === selectedInvoiceId) ?? null,
    [invoices, selectedInvoiceId]
  );

  const openInvoice = (_id: string) => {
    setSelectedInvoiceId(_id);
    setOpen(true);
  };

  return (
    <View style={styles.list}>
      {invoices.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyText}>No invoices found</Text>
        </View>
      ) : (
        invoices.map((invoice) => (
          <InvoiceCard
            key={invoice._id}
            invoice={invoice}
            onPress={() => openInvoice(invoice._id)}
          />
        ))
      )}

      <View style={styles.pagination}>
        <TouchableOpacity
          disabled={pageInfo.page <= 1}
          onPress={() => onPageChange(Math.max(1, pageInfo.page - 1))}
        >
          <Text
            style={[
              styles.pageArrow,
              pageInfo.page <= 1 && styles.disabledText,
            ]}
          >
            ‹
          </Text>
        </TouchableOpacity>

        <Text style={styles.pageText}>
          {pageInfo.page} / {pageInfo.totalPages}
        </Text>

        <TouchableOpacity
          disabled={pageInfo.page >= pageInfo.totalPages}
          onPress={() =>
            onPageChange(Math.min(pageInfo.totalPages, pageInfo.page + 1))
          }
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

      <InvoiceDetailsModal
        open={open}
        setOpen={setOpen}
        invoice={selectedInvoice}
      />
    </View>
  );
}

export default function InvoiceBalancePage() {
  const { storeID } = useAuth();

  const [page, setPage] = useState(1);
  const [bankOpen, setBankOpen] = useState(false);

  const { data, isLoading, isError, error, isFetching } =
    useGetTraderInvoices(storeID ?? "", page);

  const {
    mutate: getBalance,
    data: balanceData,
    isPending: isBalanceLoading,
  } = useGetBalance();

  useEffect(() => {
    if (!storeID) return;

    getBalance({
      storeId: storeID,
    });
  }, [storeID]);

  const invoices: InvoiceRow[] = data?.data ?? [];

  const pageInfo: PageInfo = {
    page: data?.page ?? page,
    totalPages: Math.max(1, data?.totalPages ?? 1),
    totalItems: data?.total ?? invoices.length,
  };

  const availableBalance = Number(balanceData ?? 0);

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
        <Text style={styles.mutedText}>Loading invoices...</Text>
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView style={styles.centerScreen}>
        <Text style={styles.errorText}>Error loading invoices</Text>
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
          <View>
            <Text style={styles.pageTitle}>Invoices</Text>
            <Text style={styles.pageSubtitle}>Balance and paid invoices.</Text>
          </View>

          <TouchableOpacity
            onPress={() => setBankOpen(true)}
            style={styles.bankButton}
          >
            <Text style={styles.bankButtonText}>Bank Information</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          {isFetching && (
            <Text style={styles.mutedText}>Updating invoices...</Text>
          )}

          {isBalanceLoading ? (
            <View style={styles.balanceCard}>
              <ActivityIndicator color="#fff" />
              <Text style={styles.balanceDesc}>Loading balance...</Text>
            </View>
          ) : (
            <BalanceCard availableBalance={availableBalance} />
          )}

          <InvoicesList
            invoices={invoices}
            pageInfo={pageInfo}
            onPageChange={setPage}
          />
        </View>

        {bankOpen && (
          <BankInfoModal open={bankOpen} setOpen={setBankOpen} />
        )}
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
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  pageTitle: {
    fontSize: 32,
    fontWeight: "900",
    color: "#18181b",
  },

  pageSubtitle: {
    marginTop: 5,
    fontSize: 14,
    color: "#71717a",
  },

  bankButton: {
    backgroundColor: "#18181b",
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 999,
  },

  bankButtonText: {
    color: "#fff",
    fontWeight: "900",
  },

  content: {
    paddingHorizontal: 14,
    paddingBottom: 30,
    gap: 14,
  },

  balanceCard: {
    backgroundColor: "#18181b",
    borderRadius: 26,
    padding: 20,
  },

  balanceLabel: {
    color: "#d4d4d8",
    fontSize: 13,
    fontWeight: "700",
  },

  balanceValue: {
    marginTop: 8,
    fontSize: 34,
    fontWeight: "900",
    color: "#fff",
  },

  balanceDesc: {
    marginTop: 10,
    color: "#d4d4d8",
    fontWeight: "700",
  },

  list: {
    gap: 12,
  },

  invoiceCard: {
    backgroundColor: "#fff",
    borderRadius: 26,
    padding: 16,
    borderWidth: 1,
    borderColor: "#eeeeee",
  },

  invoiceTop: {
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

  invoiceNumber: {
    marginTop: 4,
    fontSize: 19,
    fontWeight: "900",
    color: "#18181b",
  },

  invoiceBig: {
    marginTop: 4,
    fontSize: 26,
    fontWeight: "900",
    color: "#18181b",
  },

  paidBadgeSmall: {
    backgroundColor: "#dcfce7",
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 6,
  },

  paidBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#dcfce7",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
    marginBottom: 14,
  },

  paidText: {
    color: "#047857",
    fontWeight: "900",
    fontSize: 12,
  },

  amountBox: {
    backgroundColor: "#f7f5f2",
    borderRadius: 20,
    padding: 16,
    marginTop: 16,
  },

  amountLabel: {
    fontSize: 12,
    color: "#71717a",
    fontWeight: "700",
  },

  amountValue: {
    marginTop: 5,
    fontSize: 26,
    fontWeight: "900",
    color: "#18181b",
  },

  dateText: {
    marginTop: 12,
    color: "#52525b",
    fontWeight: "700",
  },

  viewButton: {
    marginTop: 14,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#18181b",
    justifyContent: "center",
    alignItems: "center",
  },

  viewText: {
    color: "#fff",
    fontWeight: "900",
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "flex-end",
  },

  handle: {
    width: 46,
    height: 5,
    borderRadius: 999,
    backgroundColor: "#d4d4d8",
    alignSelf: "center",
    marginBottom: 16,
  },

  detailsModal: {
    maxHeight: "90%",
    backgroundColor: "#f7f5f2",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 18,
  },

  bankModal: {
    maxHeight: "88%",
    backgroundColor: "#fff",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 20,
  },

  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
    alignItems: "flex-start",
    marginBottom: 14,
  },

  modalTitle: {
    fontSize: 24,
    fontWeight: "900",
    color: "#18181b",
  },

  close: {
    fontSize: 34,
    color: "#71717a",
  },

  detailsCard: {
    backgroundColor: "#fff",
    borderRadius: 22,
    padding: 16,
    marginBottom: 18,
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

  summaryBox: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 16,
  },

  summaryTitle: {
    fontWeight: "900",
    color: "#18181b",
  },

  summaryText: {
    marginTop: 8,
    color: "#52525b",
    lineHeight: 21,
  },

  input: {
    height: 54,
    borderWidth: 1,
    borderColor: "#e4e4e7",
    borderRadius: 16,
    paddingHorizontal: 14,
    fontSize: 14,
    backgroundColor: "#fafafa",
    color: "#111",
    marginBottom: 12,
  },

  statusBadge: {
    alignSelf: "flex-start",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
    marginBottom: 20,
  },

  approved: {
    backgroundColor: "#dcfce7",
  },

  pending: {
    backgroundColor: "#fef3c7",
  },

  rejected: {
    backgroundColor: "#ffe4e6",
  },

  statusText: {
    color: "#18181b",
    fontWeight: "900",
    textTransform: "capitalize",
  },

  saveButton: {
    marginTop: 10,
    height: 54,
    borderRadius: 16,
    backgroundColor: "#7e22ce",
    justifyContent: "center",
    alignItems: "center",
  },

  disabledButton: {
    opacity: 0.7,
  },

  saveText: {
    color: "#fff",
    fontWeight: "900",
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
    backgroundColor: "#fff",
    borderRadius: 22,
    padding: 24,
    alignItems: "center",
  },

  emptyText: {
    color: "#71717a",
    fontWeight: "800",
  },

  loadingBox: {
    paddingVertical: 30,
    alignItems: "center",
  },

  mutedText: {
    color: "#71717a",
    fontWeight: "700",
    marginTop: 8,
  },

  centerScreen: {
    flex: 1,
    backgroundColor: "#f7f5f2",
    justifyContent: "center",
    alignItems: "center",
  },

  errorText: {
    color: "#dc2626",
    fontWeight: "900",
  },
});