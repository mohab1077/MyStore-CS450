import { useMemo, useState } from "react";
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

import { useAuth } from "../../../contexts/AuthProvider";
import { useCreateCopon } from "../../../features/copons/hooks/useCreateCopon";
import { useShowCopons } from "../../../features/copons/hooks/useShowCopons";
import { useDeleteCopon } from "../../../features/copons/hooks/useDeleteCopon";
import { Ionicons } from "@expo/vector-icons";
import * as Clipboard from "expo-clipboard";

type CouponRow = {
  _id: string;
  Code: string;
  value: number;
  daysOfTheCopon: number;
  expiresAt: string;
};

type PageInfo = {
  page: number;
  totalPages: number;
  totalItems: number;
};

function CouponFormModal({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const { storeID } = useAuth();
  const { mutate: createCoupon, isPending } = useCreateCopon();

  const [form, setForm] = useState({
    Code: "",
    value: "",
    days: "",
  });

  const handleSubmit = () => {
    if (!storeID) {
      Toast.show({
        type: "error",
        text1: "No store selected",
      });
      return;
    }

    if (!form.Code.trim()) {
      Toast.show({
        type: "error",
        text1: "Coupon code is required",
      });
      return;
    }

    if (!form.value || Number(form.value) <= 0) {
      Toast.show({
        type: "error",
        text1: "Coupon value is required",
      });
      return;
    }

    if (!form.days || Number(form.days) <= 0) {
      Toast.show({
        type: "error",
        text1: "Coupon days is required",
      });
      return;
    }

    createCoupon(
      {
        storeId: storeID,
        Code: form.Code,
        value: Number(form.value),
        daysOfTheCopon: Number(form.days),
      },
      {
        onSuccess: (res: any) => {
          Toast.show({
            type: "success",
            text1: "Success",
            text2: String(res || "Coupon created successfully"),
          });

          setOpen(false);
          setForm({
            Code: "",
            value: "",
            days: "",
          });
        },

        onError: (error: any) => {
          Toast.show({
            type: "error",
            text1: "Create Coupon Error",
            text2: error?.response?.data || "Failed to create coupon",
          });
        },
      }
    );
  };

  return (
    <Modal visible={open} animationType="slide" transparent>
      <KeyboardAvoidingView
    style={{ flex: 1 }}
    behavior={Platform.OS === "ios" ? "padding" : "height"}
  >
      <View style={styles.overlay}>
        <View style={styles.formModal}>
          <View style={styles.handle} />

          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Create Coupon</Text>

            <TouchableOpacity onPress={() => setOpen(false)}>
              <Text style={styles.close}>×</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Coupon Code</Text>
          <TextInput
            value={form.Code}
            onChangeText={(value) =>
              setForm((prev) => ({ ...prev, Code: value }))
            }
            placeholder="Coupon code"
            autoCapitalize="characters"
            style={styles.input}
          />

          <Text style={styles.label}>Discount Value</Text>
          <TextInput
            value={form.value}
            onChangeText={(value) =>
              setForm((prev) => ({ ...prev, value }))
            }
            placeholder="Discount value"
            keyboardType="numeric"
            style={styles.input}
          />

          <Text style={styles.label}>Days</Text>
          <TextInput
            value={form.days}
            onChangeText={(value) =>
              setForm((prev) => ({ ...prev, days: value }))
            }
            placeholder="Days"
            keyboardType="numeric"
            style={styles.input}
          />

          <TouchableOpacity
            disabled={isPending}
            onPress={handleSubmit}
            style={[styles.submitButton, isPending && styles.disabledButton]}
          >
            {isPending ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.submitText}>Submit</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

function CouponDetailsModal({
  open,
  setOpen,
  coupon,
}: {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  coupon: CouponRow | null;
}) {
  if (!coupon) return null;

  return (
    <Modal visible={open} animationType="slide" transparent>
      <KeyboardAvoidingView
    style={{ flex: 1 }}
    behavior={Platform.OS === "ios" ? "padding" : "height"}
  >
      <View style={styles.overlay}>
        <View style={styles.detailsModal}>
          <View style={styles.handle} />

          <View style={styles.modalHeader}>
            <View>
              <Text style={styles.smallTitle}>COUPON DETAILS</Text>
              <Text style={styles.couponBig}>{coupon.Code}</Text>
            </View>

            <TouchableOpacity onPress={() => setOpen(false)}>
              <Text style={styles.close}>×</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>{coupon.value}% discount</Text>
          </View>

          <View style={styles.detailsCard}>
            <Text style={styles.label}>Coupon code</Text>
            

               <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Text style={styles.value}>{coupon.Code}</Text>

              <TouchableOpacity
                onPress={() =>
                  coupon.Code &&
                  Clipboard.setStringAsync(coupon.Code)
                }
              >
                <Ionicons name="copy-outline" size={20} color="#18181b" />
              </TouchableOpacity>
               </View>

            <Text style={styles.label}>Discount value</Text>
            <Text style={styles.value}>{coupon.value}%</Text>

            <Text style={styles.label}>Days valid</Text>
            <Text style={styles.value}>{coupon.daysOfTheCopon} days</Text>

            <Text style={styles.label}>Expires at</Text>
            <Text style={styles.value}>{coupon.expiresAt}</Text>
          </View>
        </View>
      </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

function CouponCard({
  coupon,
  onView,
  onDelete,
}: {
  coupon: CouponRow;
  onView: () => void;
  onDelete: () => void;
}) {
  return (
    <TouchableOpacity activeOpacity={0.85} onPress={onView} style={styles.couponCard}>
      <View style={styles.couponTop}>
        <View style={{ flex: 1 }}>
          <Text style={styles.smallTitle}>COUPON</Text>
          <Text numberOfLines={1} style={styles.couponCode}>
            {coupon.Code}
          </Text>
        </View>

        <View style={styles.discountBadgeSmall}>
          <Text style={styles.discountText}>{coupon.value}%</Text>
        </View>
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoLabel}>Validity</Text>
        <Text style={styles.infoValue}>{coupon.daysOfTheCopon} days</Text>
      </View>

      <Text numberOfLines={1} style={styles.dateText}>
        ⏳ Expires: {coupon.expiresAt}
      </Text>

      <View style={styles.cardActions}>
        <TouchableOpacity onPress={onView} style={styles.viewButton}>
          <Text style={styles.viewText}>View details</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onDelete} style={styles.deleteButton}>
          <Text style={styles.deleteText}>Delete</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

function CouponsList({
  coupons,
  pageInfo,
  onPageChange,
  onDelete,
}: {
  coupons: CouponRow[];
  pageInfo: PageInfo;
  onPageChange: (page: number) => void;
  onDelete: (_id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [selectedCouponId, setSelectedCouponId] = useState<string | null>(null);

  const selectedCoupon = useMemo(
    () => coupons.find((item) => item._id === selectedCouponId) ?? null,
    [coupons, selectedCouponId]
  );

  const openCoupon = (_id: string) => {
    setSelectedCouponId(_id);
    setOpen(true);
  };

  return (
    <View style={styles.list}>
      {coupons.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyText}>No coupons found</Text>
        </View>
      ) : (
        coupons.map((coupon) => (
          <CouponCard
            key={coupon._id}
            coupon={coupon}
            onView={() => openCoupon(coupon._id)}
            onDelete={() => onDelete(coupon._id)}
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

      <CouponDetailsModal
        open={open}
        setOpen={setOpen}
        coupon={selectedCoupon}
      />
    </View>
  );
}

export default function CouponsPage() {
  const { storeID } = useAuth();

  const [page, setPage] = useState(1);
  const [createOpen, setCreateOpen] = useState(false);

  const { data, isLoading, isError, error, isFetching } = useShowCopons(
    storeID ?? "",
    page
  );

  const coupons: CouponRow[] = data?.data ?? [];

  const pageInfo: PageInfo = {
    page: data?.page ?? page,
    totalPages: Math.max(1, data?.totalPages ?? 1),
    totalItems: data?.total ?? coupons.length,
  };

  const { mutate: deleteCoupon } = useDeleteCopon();

  const handleDelete = (_id: string) => {
    if (!storeID) return;

    deleteCoupon(
      {
        storeId: storeID,
        _id,
      },
      {
        onSuccess: (data: any) => {
          Toast.show({
            type: "success",
            text1: "Deleted",
            text2: String(data),
          });
        },

        onError: (error: any) => {
          Toast.show({
            type: "error",
            text1: "Delete Error",
            text2: error?.response?.data || "Failed to delete coupon",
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
        <Text style={styles.mutedText}>Loading coupons...</Text>
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView style={styles.centerScreen}>
        <Text style={styles.errorText}>Error loading coupons</Text>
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
            <Text style={styles.pageTitle}>Coupons</Text>
            <Text style={styles.pageSubtitle}>Manage offers and discounts.</Text>
          </View>

          <TouchableOpacity
            onPress={() => setCreateOpen(true)}
            style={styles.createButton}
          >
            <Text style={styles.createButtonText}>+ Create</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          {isFetching && (
            <Text style={styles.mutedText}>Updating coupons...</Text>
          )}

          <CouponsList
            coupons={coupons}
            pageInfo={pageInfo}
            onPageChange={setPage}
            onDelete={handleDelete}
          />
        </View>

        {createOpen && (
          <CouponFormModal open={createOpen} setOpen={setCreateOpen} />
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

  createButton: {
    backgroundColor: "#18181b",
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 999,
  },

  createButtonText: {
    color: "#fff",
    fontWeight: "900",
  },

  content: {
    paddingHorizontal: 14,
    paddingBottom: 30,
    gap: 14,
  },

  list: {
    gap: 12,
  },

  couponCard: {
    backgroundColor: "#fff",
    borderRadius: 26,
    padding: 16,
    borderWidth: 1,
    borderColor: "#eeeeee",
  },

  couponTop: {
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

  couponCode: {
    marginTop: 4,
    fontSize: 24,
    fontWeight: "900",
    color: "#18181b",
  },

  couponBig: {
    marginTop: 4,
    fontSize: 30,
    fontWeight: "900",
    color: "#18181b",
  },

  discountBadgeSmall: {
    backgroundColor: "#fef3c7",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },

  discountBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#fef3c7",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
    marginBottom: 14,
  },

  discountText: {
    color: "#b45309",
    fontWeight: "900",
    fontSize: 12,
  },

  infoBox: {
    backgroundColor: "#f7f5f2",
    borderRadius: 20,
    padding: 16,
    marginTop: 16,
  },

  infoLabel: {
    fontSize: 12,
    color: "#71717a",
    fontWeight: "700",
  },

  infoValue: {
    marginTop: 5,
    fontSize: 22,
    fontWeight: "900",
    color: "#18181b",
  },

  dateText: {
    marginTop: 12,
    color: "#52525b",
    fontWeight: "700",
  },

  cardActions: {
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
    color: "#fff",
    fontWeight: "900",
  },

  deleteButton: {
    flex: 1,
    height: 44,
    borderRadius: 14,
    backgroundColor: "#fff1f2",
    borderWidth: 1,
    borderColor: "#fecdd3",
    justifyContent: "center",
    alignItems: "center",
  },

  deleteText: {
    color: "#be123c",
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

  formModal: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 20,
  },

  detailsModal: {
    maxHeight: "90%",
    backgroundColor: "#f7f5f2",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 18,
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

  label: {
    fontSize: 12,
    color: "#71717a",
    fontWeight: "800",
    marginTop: 10,
    marginBottom: 7,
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

  submitButton: {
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

  submitText: {
    color: "#fff",
    fontWeight: "900",
  },

  detailsCard: {
    backgroundColor: "#fff",
    borderRadius: 22,
    padding: 16,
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
    backgroundColor: "#fff",
    borderRadius: 22,
    padding: 24,
    alignItems: "center",
  },

  emptyText: {
    color: "#71717a",
    fontWeight: "800",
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