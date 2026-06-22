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
} from "react-native";
import Toast from "react-native-toast-message";
import { useGetTraderDaySells } from "../../features/orders/hooks/useGetTraderDaySells";
import { useAuth } from "../../contexts/AuthProvider";
import { useEditTraderOrder } from "../../features/orders/hooks/useEditTraderOrder";
import { useGetTraderOrders } from "../../features/orders/hooks/useGetTraderOrders";


type OrderItem = {
  name: string;
  quantity: number;
};

type OrderStatus =
  | "Processing"
  | "Shipped"
  | "Delivered"
  | "Pending"
  | "Cancelled";

type PaymentStatus = "pending" | "paid";

type OrderRow = {
  _id: string;
  orderNumber: number;
  customerEmail: string;
  products: OrderItem[];
  totalAmount: number;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  shippingAddress: string;
  orderDate: string;
};

const ORDER_STATUSES: OrderStatus[] = [
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <View style={[styles.badge, styles[`status_${status}`]]}>
      <Text style={styles.badgeText}>{status}</Text>
    </View>
  );
}

function PaymentBadge({ status }: { status: PaymentStatus }) {
  return (
    <View
      style={[
        styles.badge,
        status === "paid" ? styles.paymentPaid : styles.paymentPending,
      ]}
    >
      <Text style={styles.badgeText}>{status}</Text>
    </View>
  );
}

function StatPill() {
  const { mutate, isPending, data, error } = useGetTraderDaySells();
  const { storeID } = useAuth();

  useEffect(() => {
    if (!storeID) return;
    mutate({ storeId: storeID });
  }, [storeID]);

  if (isPending) {
    return (
      <View style={styles.statCard}>
        <ActivityIndicator />
        <Text style={styles.statSubText}>Loading day sales...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.statCard}>
        <Text style={styles.errorText}>Something went wrong</Text>
      </View>
    );
  }

  return (
    <View style={styles.statCard}>
      <View style={styles.statItem}>
        <Text style={styles.statNumber}>{data?.totalSales ?? 0}</Text>
        <Text style={styles.statSubText}>Total sales today</Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.statItem}>
        <Text style={styles.statNumber}>{data?.ordersCount ?? 0}</Text>
        <Text style={styles.statSubText}>Paid orders today</Text>
      </View>
    </View>
  );
}

function OrderCard({
  order,
  onView,
  onChangeStatus,
}: {
  order: OrderRow;
  onView: () => void;
  onChangeStatus: () => void;
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onView}
      style={styles.orderCard}
    >
      <View style={styles.cardTop}>
        <View>
          <Text style={styles.orderSmallLabel}>ORDER</Text>
          <Text style={styles.orderNumber}>#{order.orderNumber}</Text>
        </View>

        <StatusBadge status={order.orderStatus} />
      </View>

      <View style={styles.amountBox}>
        <Text style={styles.amountLabel}>Total Amount</Text>
        <Text style={styles.amountValue}>
          ${order.totalAmount.toFixed(2)}
        </Text>
      </View>

      <View style={styles.infoLine}>
        <Text style={styles.infoIcon}>👤</Text>
        <Text numberOfLines={1} style={styles.infoText}>
          {order.customerEmail}
        </Text>
      </View>

      <View style={styles.infoLine}>
        <Text style={styles.infoIcon}>📍</Text>
        <Text numberOfLines={1} style={styles.infoText}>
          {order.shippingAddress}
        </Text>
      </View>

      <View style={styles.infoLine}>
        <Text style={styles.infoIcon}>🗓️</Text>
        <Text numberOfLines={1} style={styles.infoText}>
          {order.orderDate}
        </Text>
      </View>

      <View style={styles.cardFooter}>
        <PaymentBadge status={order.paymentStatus} />

        <TouchableOpacity
          onPress={onChangeStatus}
          style={styles.statusButton}
        >
          <Text style={styles.statusButtonText}>Change Status</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

function OrderDetailsModal({
  open,
  onClose,
  order,
}: {
  open: boolean;
  onClose: () => void;
  order: OrderRow | null;
}) {
  if (!order) return null;

  const totalItems = order.products.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <Modal visible={open} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.detailsModal}>
          <View style={styles.modalHandle} />

          <View style={styles.detailsHeader}>
            <View>
              <Text style={styles.detailsSmall}>ORDER DETAILS</Text>
              <Text style={styles.detailsTitle}>#{order.orderNumber}</Text>
            </View>

            <TouchableOpacity onPress={onClose}>
              <Text style={styles.close}>×</Text>
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.rowWrap}>
              <StatusBadge status={order.orderStatus} />
              <PaymentBadge status={order.paymentStatus} />
            </View>

            <View style={styles.detailsCard}>
              <Text style={styles.label}>Customer email</Text>
              <Text style={styles.value}>{order.customerEmail}</Text>

              <Text style={styles.label}>Date</Text>
              <Text style={styles.value}>{order.orderDate}</Text>

              <Text style={styles.label}>Shipping address</Text>
              <Text style={styles.value}>{order.shippingAddress}</Text>

              <Text style={styles.label}>Total items</Text>
              <Text style={styles.value}>{totalItems}</Text>

              <Text style={styles.label}>Total amount</Text>
              <Text style={styles.value}>
                ${order.totalAmount.toFixed(2)}
              </Text>
            </View>

            <Text style={styles.sectionTitle}>Products</Text>

            {order.products.map((item, index) => (
              <View key={index} style={styles.productItem}>
                <View>
                  <Text style={styles.productName}>
                    {item.name}
                  </Text>
                  <Text style={styles.productSub}>Product item</Text>
                </View>

                <View style={styles.qtyBadge}>
                  <Text style={styles.qtyText}>x{item.quantity}</Text>
                </View>
              </View>
            ))}
          </ScrollView>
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
  currentStatus: OrderStatus;
  onSelect: (status: OrderStatus) => void;
}) {
  return (
    <Modal visible={open} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.statusModal}>
          <View style={styles.modalHandle} />

          <Text style={styles.statusModalTitle}>Change Order Status</Text>

          {ORDER_STATUSES.map((status) => (
            <TouchableOpacity
              key={status}
              style={[
                styles.statusOption,
                currentStatus === status && styles.statusOptionActive,
              ]}
              onPress={() => onSelect(status)}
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

          <TouchableOpacity
            onPress={onClose}
            style={styles.cancelStatusButton}
          >
            <Text style={styles.cancelStatusText}>Cancel</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

function OrdersList({
  rows,
  setRows,
}: {
  rows: OrderRow[];
  setRows: React.Dispatch<React.SetStateAction<OrderRow[]>>;
}) {
  const { storeID } = useAuth();
  const { mutate } = useEditTraderOrder();

  const [detailsOpen, setDetailsOpen] = useState(false);
  const [statusOpen, setStatusOpen] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const selectedOrder = useMemo(
    () => rows.find((row) => row._id === selectedOrderId) ?? null,
    [rows, selectedOrderId]
  );

  const updateOrderStatus = (id: string, newStatus: OrderStatus) => {
    if (!storeID) return;

    mutate(
      {
        storeId: storeID,
        _id: id,
        orderStatus: newStatus,
      },
      {
        onSuccess: (data: any) => {
          Toast.show({
            type: "success",
            text1: "Success",
            text2: String(data),
          });

          setRows((prev) =>
            prev.map((row) =>
              row._id === id ? { ...row, orderStatus: newStatus } : row
            )
          );

          setStatusOpen(false);
        },

        onError: (error: any) => {
          Toast.show({
            type: "error",
            text1: "Order Error",
            text2: error?.response?.data || "Something went wrong",
          });
        },
      }
    );
  };

  if (rows.length === 0) {
    return (
      <View style={styles.emptyBox}>
        <Text style={styles.emptyText}>No orders found</Text>
      </View>
    );
  }

  return (
    <View style={styles.ordersList}>
      {rows.map((row) => (
        <OrderCard
          key={row._id}
          order={row}
          onView={() => {
            setSelectedOrderId(row._id);
            setDetailsOpen(true);
          }}
          onChangeStatus={() => {
            setSelectedOrderId(row._id);
            setStatusOpen(true);
          }}
        />
      ))}

      <OrderDetailsModal
        open={detailsOpen}
        onClose={() => setDetailsOpen(false)}
        order={selectedOrder}
      />

      {selectedOrder && (
        <StatusModal
          open={statusOpen}
          onClose={() => setStatusOpen(false)}
          currentStatus={selectedOrder.orderStatus}
          onSelect={(status) =>
            updateOrderStatus(selectedOrder._id, status)
          }
        />
      )}
    </View>
  );
}

export default function TraderHome() {
  const { storeID } = useAuth();

  const [page, setPage] = useState(1);
  const [rows, setRows] = useState<OrderRow[]>([]);

  const { data, isLoading, isError, isFetching } = useGetTraderOrders(
    storeID!,
    page
  );

  useEffect(() => {
    if (data?.data) {
      setRows(data.data);
    }
  }, [data]);

  const pageInfo = {
    page: data?.page ?? 1,
    totalPages: data?.totalPages ?? 1,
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
        <Text style={styles.loadingText}>Loading orders...</Text>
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
        <View style={styles.pageHeader}>
          <Text style={styles.pageTitle}>Orders</Text>
          <Text style={styles.pageSubtitle}>
            Track and manage your store orders.
          </Text>
        </View>

        <View style={styles.content}>
          <StatPill />

          {isFetching && (
            <Text style={styles.updatingText}>Updating orders...</Text>
          )}

          <OrdersList rows={rows} setRows={setRows} />

          <View style={styles.pagination}>
            <TouchableOpacity
              disabled={page <= 1}
              onPress={() => setPage((old) => Math.max(old - 1, 1))}
            >
              <Text style={[styles.pageArrow, page <= 1 && styles.disabled]}>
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
                  pageInfo.page >= pageInfo.totalPages && styles.disabled,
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

  pageHeader: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 16,
  },

  pageTitle: {
    fontSize: 32,
    fontWeight: "900",
    color: "#18181b",
    letterSpacing: -1,
  },

  pageSubtitle: {
    marginTop: 6,
    fontSize: 14,
    color: "#71717a",
  },

  content: {
    paddingHorizontal: 14,
    paddingBottom: 30,
    gap: 14,
  },

  statCard: {
    flexDirection: "row",
    backgroundColor: "#18181b",
    borderRadius: 24,
    padding: 18,
    alignItems: "center",
  },

  statItem: {
    flex: 1,
  },

  statNumber: {
    fontSize: 24,
    fontWeight: "900",
    color: "#ffffff",
  },

  statSubText: {
    marginTop: 5,
    fontSize: 12,
    color: "#d4d4d8",
    fontWeight: "700",
  },

  divider: {
    width: 1,
    height: 44,
    backgroundColor: "rgba(255,255,255,0.2)",
    marginHorizontal: 14,
  },

  ordersList: {
    gap: 14,
  },

  orderCard: {
    backgroundColor: "#ffffff",
    borderRadius: 26,
    padding: 16,
    borderWidth: 1,
    borderColor: "#eeeeee",
  },

  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 16,
  },

  orderSmallLabel: {
    fontSize: 11,
    fontWeight: "900",
    color: "#a1a1aa",
    letterSpacing: 1,
  },

  orderNumber: {
    marginTop: 3,
    fontSize: 24,
    fontWeight: "900",
    color: "#18181b",
  },

  amountBox: {
    backgroundColor: "#f7f5f2",
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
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

  infoLine: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 9,
  },

  infoIcon: {
    fontSize: 15,
    width: 22,
  },

  infoText: {
    flex: 1,
    fontSize: 13,
    color: "#52525b",
    fontWeight: "700",
  },

  cardFooter: {
    marginTop: 10,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: "#f1f1f1",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  badge: {
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 6,
    alignSelf: "flex-start",
  },

  badgeText: {
    fontSize: 11,
    fontWeight: "900",
    color: "#18181b",
    textTransform: "capitalize",
  },

  status_Pending: {
    backgroundColor: "#fef3c7",
  },

  status_Processing: {
    backgroundColor: "#dbeafe",
  },

  status_Shipped: {
    backgroundColor: "#ede9fe",
  },

  status_Delivered: {
    backgroundColor: "#dcfce7",
  },

  status_Cancelled: {
    backgroundColor: "#ffe4e6",
  },

  paymentPaid: {
    backgroundColor: "#dcfce7",
  },

  paymentPending: {
    backgroundColor: "#e4e4e7",
  },

  statusButton: {
    backgroundColor: "#18181b",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 999,
  },

  statusButtonText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "900",
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "flex-end",
  },

  modalHandle: {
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

  detailsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 14,
  },

  detailsSmall: {
    fontSize: 11,
    fontWeight: "900",
    color: "#a1a1aa",
    letterSpacing: 1,
  },

  detailsTitle: {
    fontSize: 30,
    fontWeight: "900",
    color: "#18181b",
  },

  close: {
    fontSize: 34,
    color: "#71717a",
  },

  rowWrap: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 14,
  },

  detailsCard: {
    backgroundColor: "#ffffff",
    borderRadius: 22,
    padding: 16,
    marginBottom: 18,
  },

  label: {
    fontSize: 12,
    color: "#71717a",
    fontWeight: "800",
    marginTop: 10,
  },

  value: {
    marginTop: 5,
    fontSize: 14,
    color: "#18181b",
    fontWeight: "800",
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: "#18181b",
    marginBottom: 12,
  },

  productItem: {
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 14,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  productName: {
    fontSize: 15,
    fontWeight: "900",
    color: "#18181b",
  },

  productSub: {
    marginTop: 4,
    fontSize: 12,
    color: "#71717a",
  },

  qtyBadge: {
    backgroundColor: "#18181b",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },

  qtyText: {
    color: "#ffffff",
    fontWeight: "900",
    fontSize: 12,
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
  },

  statusOptionTextActive: {
    color: "#ffffff",
  },

  checkMark: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "900",
  },

  cancelStatusButton: {
    marginTop: 8,
    height: 52,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f4f4f5",
  },

  cancelStatusText: {
    fontWeight: "900",
    color: "#18181b",
  },

  updatingText: {
    color: "#71717a",
    fontWeight: "700",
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

  disabled: {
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
  },

  loadingText: {
    marginTop: 10,
    color: "#71717a",
    fontWeight: "700",
  },

  errorText: {
    color: "#dc2626",
    fontWeight: "900",
  },
});