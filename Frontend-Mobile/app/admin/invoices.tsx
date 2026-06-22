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
import { useGetAdminInvoices } from "../../features/invoices/hooks/useGetAdminInvoices";
import { useSearchLimitInvoices } from "../../features/invoices/hooks/useSearchLimitInvoices";
import { useSearchTotalInvoices } from "../../features/invoices/hooks/useSearchTotalInvoices";



type InvoiceRow = {
  _id: string;
  invoiceNumber: string;
  amountPaid: number;
  date: string;
};

type InvoicesResponse = {
  data: InvoiceRow[];
  page: number;
  totalPages: number;
  total: number;
};

function normalizeResponse(data: any): InvoicesResponse {
  return data?.msg ?? data;
}

function formatDate(value: string) {
  if (!value) return "-";
  return new Date(value).toLocaleDateString();
}

function SearchAndFilters({
  search,
  onSearchChange,
  onSubmitSearch,
  suggestions,
  showSuggestions,
  onSelectSuggestion,
}: {
  search: string;
  onSearchChange: (value: string) => void;
  onSubmitSearch: () => void;
  suggestions: InvoiceRow[];
  showSuggestions: boolean;
  onSelectSuggestion: (invoice: InvoiceRow) => void;
}) {
  return (
    <View style={styles.searchCard}>
      <View style={styles.searchRow}>
        <TextInput
          value={search}
          onChangeText={onSearchChange}
          placeholder="Search invoice..."
          placeholderTextColor="#a1a1aa"
          style={styles.searchInput}
          returnKeyType="search"
          onSubmitEditing={onSubmitSearch}
        />

        <TouchableOpacity onPress={onSubmitSearch} style={styles.searchButton}>
          <Text style={styles.searchButtonText}>Search</Text>
        </TouchableOpacity>
      </View>

      {showSuggestions && (
        <View style={styles.suggestionsBox}>
          {suggestions.slice(0, 5).map((item) => (
            <TouchableOpacity
              key={item._id}
              onPress={() => onSelectSuggestion(item)}
              style={styles.suggestionItem}
            >
              <View style={{ flex: 1 }}>
                <Text numberOfLines={1} style={styles.suggestionTitle}>
                  {item.invoiceNumber}
                </Text>

                <Text style={styles.suggestionSub}>{formatDate(item.date)}</Text>
              </View>

              <Text style={styles.suggestionAmount}>${item.amountPaid}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}

function InvoiceDetailsModal({
  open,
  onClose,
  invoice,
}: {
  open: boolean;
  onClose: () => void;
  invoice: InvoiceRow | null;
}) {
  if (!invoice) return null;

  return (
    <Modal visible={open} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.detailsModal}>
          <View style={styles.handle} />

          <View style={styles.modalHeader}>
            <View style={{ flex: 1 }}>
              <Text style={styles.smallTitle}>INVOICE DETAILS</Text>
              <Text numberOfLines={1} style={styles.modalTitle}>
                {invoice.invoiceNumber}
              </Text>
            </View>

            <TouchableOpacity onPress={onClose}>
              <Text style={styles.close}>×</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.amountBoxLarge}>
            <Text style={styles.amountLabel}>Amount paid</Text>
            <Text style={styles.amountValueLarge}>${invoice.amountPaid}</Text>
          </View>

          <View style={styles.detailsCard}>
            <Text style={styles.label}>Invoice ID</Text>
            <Text style={styles.value}>{invoice._id}</Text>

            <Text style={styles.label}>Invoice number</Text>
            <Text style={styles.value}>{invoice.invoiceNumber}</Text>

            <Text style={styles.label}>Date</Text>
            <Text style={styles.value}>{formatDate(invoice.date)}</Text>

            <Text style={styles.label}>Amount paid</Text>
            <Text style={styles.value}>${invoice.amountPaid}</Text>
          </View>
        </View>
      </View>
    </Modal>
  );
}

function InvoiceCard({
  invoice,
  onView,
}: {
  invoice: InvoiceRow;
  onView: () => void;
}) {
  return (
    <TouchableOpacity activeOpacity={0.85} onPress={onView} style={styles.invoiceCard}>
      <View style={styles.invoiceTop}>
        <View style={{ flex: 1 }}>
          <Text style={styles.smallTitle}>INVOICE</Text>
          <Text numberOfLines={1} style={styles.invoiceNumber}>
            {invoice.invoiceNumber}
          </Text>
        </View>

        <View style={styles.paidBadge}>
          <Text style={styles.paidText}>${invoice.amountPaid}</Text>
        </View>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoLabel}>Date</Text>
        <Text style={styles.infoValue}>{formatDate(invoice.date)}</Text>
      </View>

      <Text numberOfLines={1} style={styles.invoiceId}>
        ID: {invoice._id}
      </Text>

      <TouchableOpacity onPress={onView} style={styles.viewButton}>
        <Text style={styles.viewText}>View details</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

function InvoicesList({ rows }: { rows: InvoiceRow[] }) {
  const [open, setOpen] = useState(false);
  const [selectedInvoiceId, setSelectedInvoiceId] = useState<string | null>(null);

  const selectedInvoice =
    rows.find((row) => row._id === selectedInvoiceId) ?? null;

  const openInvoice = (id: string) => {
    setSelectedInvoiceId(id);
    setOpen(true);
  };

  if (rows.length === 0) {
    return (
      <View style={styles.emptyBox}>
        <Text style={styles.emptyText}>No invoices found</Text>
      </View>
    );
  }

  return (
    <View style={styles.list}>
      {rows.map((row) => (
        <InvoiceCard
          key={row._id}
          invoice={row}
          onView={() => openInvoice(row._id)}
        />
      ))}

      <InvoiceDetailsModal
        open={open}
        onClose={() => setOpen(false)}
        invoice={selectedInvoice}
      />
    </View>
  );
}

export default function AdminInvoicesPage() {
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState<InvoiceRow[]>([]);

  const [search, setSearch] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");

  const cleanSearch = search.trim();
  const cleanSubmittedSearch = submittedSearch.trim();

  const allInvoicesQuery = useGetAdminInvoices(page);
  const searchSuggestionsQuery = useSearchLimitInvoices(cleanSearch);
  const searchTotalQuery = useSearchTotalInvoices(cleanSubmittedSearch, page);

  const isSearchMode = cleanSubmittedSearch.length > 0;

  const activeData = isSearchMode ? searchTotalQuery.data : allInvoicesQuery.data;
  const normalized = normalizeResponse(activeData);

  const suggestionsData = normalizeResponse(searchSuggestionsQuery.data);

  const suggestions: InvoiceRow[] = Array.isArray(suggestionsData)
    ? suggestionsData
    : suggestionsData?.data ?? [];

  useEffect(() => {
    if (normalized?.data) {
      setRows(normalized.data);
    }
  }, [activeData]);

  const handleSubmitSearch = () => {
    setPage(1);
    setSubmittedSearch(cleanSearch);
  };

  const handleSelectSuggestion = (invoice: InvoiceRow) => {
    setSearch(invoice.invoiceNumber);
    setSubmittedSearch(invoice.invoiceNumber);
    setPage(1);
  };

  const pageInfo = {
    page: normalized?.page ?? 1,
    totalPages: normalized?.totalPages ?? 1,
    total: normalized?.total ?? 0,
  };

  const isLoading = isSearchMode
    ? searchTotalQuery.isLoading
    : allInvoicesQuery.isLoading;

  const isError = isSearchMode
    ? searchTotalQuery.isError
    : allInvoicesQuery.isError;

  const isFetching = isSearchMode
    ? searchTotalQuery.isFetching
    : allInvoicesQuery.isFetching;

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
        <Text style={styles.errorText}>Something went wrong</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Invoice Management</Text>
          <Text style={styles.subtitle}>View and search all paid invoices.</Text>
        </View>

        <View style={styles.content}>
          <SearchAndFilters
            search={search}
            onSearchChange={setSearch}
            onSubmitSearch={handleSubmitSearch}
            suggestions={suggestions}
            showSuggestions={!!cleanSearch && suggestions.length > 0}
            onSelectSuggestion={handleSelectSuggestion}
          />

          {isFetching && (
            <Text style={styles.mutedText}>Updating invoices...</Text>
          )}

          <InvoicesList rows={rows} />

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
  },

  content: {
    paddingHorizontal: 14,
    paddingBottom: 30,
    gap: 14,
  },

  searchCard: {
    backgroundColor: "#ffffff",
    borderRadius: 22,
    padding: 14,
    borderWidth: 1,
    borderColor: "#eeeeee",
  },

  searchRow: {
    flexDirection: "row",
    gap: 10,
  },

  searchInput: {
    flex: 1,
    height: 48,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#d4d4d8",
    paddingHorizontal: 14,
    color: "#18181b",
    backgroundColor: "#fafafa",
  },

  searchButton: {
    height: 48,
    paddingHorizontal: 16,
    borderRadius: 14,
    backgroundColor: "#18181b",
    justifyContent: "center",
    alignItems: "center",
  },

  searchButtonText: {
    color: "#ffffff",
    fontWeight: "900",
  },

  suggestionsBox: {
    marginTop: 12,
    borderWidth: 1,
    borderColor: "#e4e4e7",
    borderRadius: 18,
    overflow: "hidden",
  },

  suggestionItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 12,
    backgroundColor: "#ffffff",
  },

  suggestionTitle: {
    fontSize: 14,
    fontWeight: "900",
    color: "#18181b",
  },

  suggestionSub: {
    marginTop: 3,
    fontSize: 12,
    color: "#71717a",
    fontWeight: "600",
  },

  suggestionAmount: {
    fontSize: 13,
    fontWeight: "900",
    color: "#18181b",
  },

  list: {
    gap: 12,
  },

  invoiceCard: {
    backgroundColor: "#ffffff",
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
    fontSize: 24,
    fontWeight: "900",
    color: "#18181b",
  },

  paidBadge: {
    backgroundColor: "#dcfce7",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },

  paidText: {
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
    fontSize: 15,
    color: "#18181b",
    fontWeight: "900",
  },

  invoiceId: {
    marginTop: 12,
    fontSize: 12,
    color: "#71717a",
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
    color: "#ffffff",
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

  close: {
    fontSize: 34,
    color: "#71717a",
  },

  amountBoxLarge: {
    backgroundColor: "#18181b",
    borderRadius: 24,
    padding: 18,
    marginBottom: 16,
  },

  amountLabel: {
    color: "#d4d4d8",
    fontSize: 13,
    fontWeight: "700",
  },

  amountValueLarge: {
    marginTop: 8,
    color: "#ffffff",
    fontSize: 34,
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