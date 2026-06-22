import { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
  Modal,
} from "react-native";
import Toast from "react-native-toast-message";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateShopStatus } from "../../features/shop/api/updateShopStatus";
import { shopKeys } from "../../features/shop/api/shopKeys";
import { useGetAllShops } from "../../features/shop/hooks/useGetAllShops";
import { useSearchShops } from "../../features/shop/hooks/useSearchShops";
import { useSearchAllShops } from "../../features/shop/hooks/useSearchAllShops";


type ShopStatus = "active" | "banned";

type ShopRow = {
  _id: string;
  ShopName: string;
  websiteId: string;
  shopNumber: string;
  Status: ShopStatus;
  logo?: string;
};

type ShopsResponse = {
  data: ShopRow[];
  page: number;
  totalPages: number;
  total: number;
};

function normalizeResponse(data: any): ShopsResponse {
  return data?.msg ?? data;
}

const API_URL = process.env.EXPO_PUBLIC_API_URL;

const getImageUrl = (url?: string) => {
  if (!url) return "https://placehold.co/200x200?text=Logo";
  return url.replace("http://localhost:5001", API_URL || "");
};

function useUpdateShopStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateShopStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: shopKeys.all });
    },
  });
}

function StatusBadge({ status }: { status: ShopStatus }) {
  return (
    <View
      style={[
        styles.statusBadge,
        status === "active" ? styles.activeBadge : styles.bannedBadge,
      ]}
    >
      <Text
        style={[
          styles.statusText,
          status === "active" ? styles.activeText : styles.bannedText,
        ]}
      >
        {status}
      </Text>
    </View>
  );
}

function ShopDetailsModal({
  open,
  onClose,
  shop,
}: {
  open: boolean;
  onClose: () => void;
  shop: ShopRow | null;
}) {
  if (!shop) return null;

  return (
    <Modal visible={open} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.detailsModal}>
          <View style={styles.handle} />

          <View style={styles.modalHeader}>
            <View style={{ flex: 1 }}>
              <Text style={styles.smallTitle}>SHOP DETAILS</Text>
              <Text numberOfLines={1} style={styles.modalTitle}>
                {shop.ShopName}
              </Text>
            </View>

            <TouchableOpacity onPress={onClose}>
              <Text style={styles.close}>×</Text>
            </TouchableOpacity>
          </View>

          <Image
            source={{ uri: getImageUrl(shop.logo) }}
            style={styles.detailsLogo}
          />

          <View style={styles.detailsCard}>
            <Text style={styles.label}>Shop ID</Text>
            <Text style={styles.value}>{shop._id}</Text>

            <Text style={styles.label}>Shop Name</Text>
            <Text style={styles.value}>{shop.ShopName}</Text>

            <Text style={styles.label}>Website ID</Text>
            <Text style={styles.value}>{shop.websiteId}</Text>

            <Text style={styles.label}>Shop Number</Text>
            <Text style={styles.value}>{shop.shopNumber}</Text>

            <Text style={styles.label}>Status</Text>
            <StatusBadge status={shop.Status} />
          </View>
        </View>
      </View>
    </Modal>
  );
}

function StatusModal({
  open,
  onClose,
  currentStatus,
  onSelect,
}: {
  open: boolean;
  onClose: () => void;
  currentStatus: ShopStatus;
  onSelect: (status: ShopStatus) => void;
}) {
  return (
    <Modal visible={open} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.statusModal}>
          <View style={styles.handle} />

          <Text style={styles.statusModalTitle}>Change Shop Status</Text>

          {(["active", "banned"] as ShopStatus[]).map((status) => (
            <TouchableOpacity
              key={status}
              onPress={() => onSelect(status)}
              style={[
                styles.statusOption,
                currentStatus === status && styles.statusOptionActive,
              ]}
            >
              <Text
                style={[
                  styles.statusOptionText,
                  currentStatus === status && styles.statusOptionTextActive,
                ]}
              >
                {status}
              </Text>

              {currentStatus === status && (
                <Text style={styles.checkMark}>✓</Text>
              )}
            </TouchableOpacity>
          ))}

          <TouchableOpacity onPress={onClose} style={styles.cancelButton}>
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

function ShopCard({
  shop,
  onView,
  onChangeStatus,
}: {
  shop: ShopRow;
  onView: () => void;
  onChangeStatus: () => void;
}) {
  return (
    <TouchableOpacity activeOpacity={0.85} onPress={onView} style={styles.shopCard}>
      <View style={styles.shopTop}>
        <Image source={{ uri: getImageUrl(shop.logo) }} style={styles.shopLogo} />

        <View style={styles.shopInfo}>
          <Text numberOfLines={1} style={styles.shopName}>
            {shop.ShopName}
          </Text>

          <Text numberOfLines={1} style={styles.websiteId}>
            {shop.websiteId}
          </Text>
        </View>

        <StatusBadge status={shop.Status} />
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoLabel}>Shop Number</Text>
        <Text style={styles.infoValue}>{shop.shopNumber}</Text>
      </View>

      <View style={styles.actionsRow}>
        <TouchableOpacity onPress={onView} style={styles.viewButton}>
          <Text style={styles.viewText}>View</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onChangeStatus} style={styles.statusButton}>
          <Text style={styles.statusButtonText}>Change Status</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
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
  suggestions: ShopRow[];
  showSuggestions: boolean;
  onSelectSuggestion: (shop: ShopRow) => void;
}) {
  return (
    <View style={styles.searchCard}>
      <View style={styles.searchRow}>
        <TextInput
          value={search}
          onChangeText={onSearchChange}
          placeholder="Search shop..."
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
              <Image
                source={{ uri: getImageUrl(item.logo) }}
                style={styles.suggestionLogo}
              />

              <View style={{ flex: 1 }}>
                <Text numberOfLines={1} style={styles.suggestionName}>
                  {item.ShopName}
                </Text>

                <Text numberOfLines={1} style={styles.suggestionWebsite}>
                  {item.websiteId}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}

function ShopsList({
  rows,
  setRows,
}: {
  rows: ShopRow[];
  setRows: React.Dispatch<React.SetStateAction<ShopRow[]>>;
}) {
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [statusOpen, setStatusOpen] = useState(false);
  const [selectedShopId, setSelectedShopId] = useState<string | null>(null);

  const { mutate } = useUpdateShopStatus();

  const selectedShop = rows.find((row) => row._id === selectedShopId) ?? null;

  const updateStatus = (id: string, Status: ShopStatus) => {
    mutate(
      { _id: id, Status },
      {
        onSuccess: (data: any) => {
          Toast.show({
            type: "success",
            text1: "Success",
            text2: data?.msg || "Shop status updated",
          });

          setRows((prev) =>
            prev.map((row) => (row._id === id ? { ...row, Status } : row))
          );

          setStatusOpen(false);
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
        <Text style={styles.emptyText}>No shops found</Text>
      </View>
    );
  }

  return (
    <View style={styles.list}>
      {rows.map((row) => (
        <ShopCard
          key={row._id}
          shop={row}
          onView={() => {
            setSelectedShopId(row._id);
            setDetailsOpen(true);
          }}
          onChangeStatus={() => {
            setSelectedShopId(row._id);
            setStatusOpen(true);
          }}
        />
      ))}

      <ShopDetailsModal
        open={detailsOpen}
        onClose={() => setDetailsOpen(false)}
        shop={selectedShop}
      />

      {selectedShop && (
        <StatusModal
          open={statusOpen}
          onClose={() => setStatusOpen(false)}
          currentStatus={selectedShop.Status}
          onSelect={(status) => updateStatus(selectedShop._id, status)}
        />
      )}
    </View>
  );
}

export default function ShopManagementPage() {
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState<ShopRow[]>([]);

  const [search, setSearch] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");

  const cleanSearch = search.trim();
  const cleanSubmittedSearch = submittedSearch.trim();

  const allShopsQuery = useGetAllShops(page);
  const searchSuggestionsQuery = useSearchShops(cleanSearch);
  const searchAllQuery = useSearchAllShops(cleanSubmittedSearch, page);

  const isSearchMode = cleanSubmittedSearch.length > 0;

  const activeData = isSearchMode ? searchAllQuery.data : allShopsQuery.data;
  const normalized = normalizeResponse(activeData);

  const suggestionsData = normalizeResponse(searchSuggestionsQuery.data);

  const suggestions: ShopRow[] = Array.isArray(suggestionsData)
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

  const handleSelectSuggestion = (shop: ShopRow) => {
    setSearch(shop.ShopName);
    setSubmittedSearch(shop.ShopName);
    setPage(1);
  };

  const pageInfo = {
    page: normalized?.page ?? 1,
    totalPages: normalized?.totalPages ?? 1,
    total: normalized?.total ?? 0,
  };

  const isLoading = isSearchMode
    ? searchAllQuery.isLoading
    : allShopsQuery.isLoading;

  const isError = isSearchMode
    ? searchAllQuery.isError
    : allShopsQuery.isError;

  const isFetching = isSearchMode
    ? searchAllQuery.isFetching
    : allShopsQuery.isFetching;

  if (isLoading) {
    return (
      <SafeAreaView style={styles.centerScreen}>
        <ActivityIndicator size="large" />
        <Text style={styles.mutedText}>Loading shops...</Text>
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
          <Text style={styles.title}>Shop Management</Text>
          <Text style={styles.subtitle}>Manage stores and their status.</Text>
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
            <Text style={styles.mutedText}>Updating shops...</Text>
          )}

          <ShopsList rows={rows} setRows={setRows} />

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

  suggestionLogo: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "#e4e4e7",
  },

  suggestionName: {
    fontSize: 14,
    fontWeight: "900",
    color: "#18181b",
  },

  suggestionWebsite: {
    marginTop: 3,
    fontSize: 12,
    color: "#71717a",
    fontWeight: "600",
  },

  list: {
    gap: 12,
  },

  shopCard: {
    backgroundColor: "#ffffff",
    borderRadius: 26,
    padding: 16,
    borderWidth: 1,
    borderColor: "#eeeeee",
  },

  shopTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  shopLogo: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: "#e4e4e7",
  },

  shopInfo: {
    flex: 1,
  },

  shopName: {
    fontSize: 17,
    fontWeight: "900",
    color: "#18181b",
  },

  websiteId: {
    marginTop: 4,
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

  activeBadge: {
    backgroundColor: "#dcfce7",
  },

  bannedBadge: {
    backgroundColor: "#ffe4e6",
  },

  statusText: {
    fontSize: 11,
    fontWeight: "900",
    textTransform: "capitalize",
  },

  activeText: {
    color: "#047857",
  },

  bannedText: {
    color: "#be123c",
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

  actionsRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 14,
  },

  viewButton: {
    flex: 1,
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

  statusButton: {
    flex: 1,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#f4f4f5",
    justifyContent: "center",
    alignItems: "center",
  },

  statusButtonText: {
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

  smallTitle: {
    fontSize: 11,
    fontWeight: "900",
    color: "#a1a1aa",
    letterSpacing: 1,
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

  detailsLogo: {
    width: "100%",
    height: 170,
    borderRadius: 22,
    backgroundColor: "#ffffff",
    marginBottom: 16,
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

  statusModal: {
    backgroundColor: "#ffffff",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 20,
  },

  statusModalTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#18181b",
    marginBottom: 16,
  },

  statusOption: {
    height: 54,
    borderRadius: 18,
    paddingHorizontal: 16,
    marginBottom: 10,
    backgroundColor: "#f7f5f2",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  statusOptionActive: {
    backgroundColor: "#18181b",
  },

  statusOptionText: {
    fontSize: 15,
    fontWeight: "900",
    color: "#52525b",
    textTransform: "capitalize",
  },

  statusOptionTextActive: {
    color: "#ffffff",
  },

  checkMark: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "900",
  },

  cancelButton: {
    marginTop: 8,
    height: 52,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f4f4f5",
  },

  cancelText: {
    fontWeight: "900",
    color: "#18181b",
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