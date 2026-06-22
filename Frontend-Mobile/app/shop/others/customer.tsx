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
} from "react-native";

import { useAuth } from "../../../contexts/AuthProvider";
import { useGetCustomers } from "../../../features/customers/hooks/useGetCustomers";
import { useGetCustomerOrders } from "../../../features/customers/hooks/useGetCustomerOrders";


type OrderItem = {
  name: string;
  quantity: number;
};

type CustomerOrder = {
  _id: string;
  orderNumber: number;
  products: OrderItem[];
  totalAmount: number;
  shippingAddress: string;
  orderDate: string;
};

type CustomerRow = {
  _id: string;
  name: string;
  phone: string;
  orders?: CustomerOrder[];
};

type PageInfo = {
  page: number;
  totalPages: number;
  totalItems: number;
};

function Header({
  title,
  subtitle,
  onBack,
}: {
  title: string;
  subtitle?: string;
  onBack?: () => void;
}) {
  return (
    <View style={styles.header}>
      {onBack && (
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backText}>‹ Back</Text>
        </TouchableOpacity>
      )}

      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

function OrderDetailsModal({
  open,
  onClose,
  order,
}: {
  open: boolean;
  onClose: () => void;
  order: CustomerOrder | null;
}) {
  if (!order) return null;

  return (
    <Modal visible={open} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.detailsModal}>
          <View style={styles.handle} />

          <View style={styles.modalHeader}>
            <View>
              <Text style={styles.smallTitle}>ORDER DETAILS</Text>
              <Text style={styles.modalTitle}>#{order.orderNumber}</Text>
            </View>

            <TouchableOpacity onPress={onClose}>
              <Text style={styles.close}>×</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.paidBadge}>
            <Text style={styles.paidText}>Paid order</Text>
          </View>

          <View style={styles.detailsCard}>
            <Text style={styles.label}>Total amount</Text>
            <Text style={styles.value}>${order.totalAmount.toFixed(2)}</Text>

            <Text style={styles.label}>Order date</Text>
            <Text style={styles.value}>{order.orderDate}</Text>

            <Text style={styles.label}>Shipping address</Text>
            <Text style={styles.value}>{order.shippingAddress}</Text>
          </View>

          <Text style={styles.sectionTitle}>Products</Text>

          {order.products.map((product, index) => (
            <View key={index} style={styles.productItem}>
              <Text style={styles.productName}>{product.name || "Product"}</Text>
              <View style={styles.qtyBadge}>
                <Text style={styles.qtyText}>x{product.quantity}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>
    </Modal>
  );
}

function CustomerCard({
  customer,
  onViewOrders,
}: {
  customer: CustomerRow;
  onViewOrders: () => void;
}) {
  const orders = customer.orders ?? [];
  const totalSpent = orders.reduce((sum, order) => sum + order.totalAmount, 0);

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onViewOrders}
      style={styles.customerCard}
    >
      <View style={styles.customerTop}>
        <View style={styles.avatarBox}>
          <Text style={styles.avatarText}>
            {customer.name ? customer.name[0].toUpperCase() : "C"}
          </Text>
        </View>

        <View style={styles.customerInfo}>
          <Text numberOfLines={1} style={styles.customerName}>
            {customer.name}
          </Text>
          <Text style={styles.customerPhone}>{customer.phone}</Text>
        </View>

        <View style={styles.ordersBadge}>
          <Text style={styles.ordersBadgeText}>{orders.length} orders</Text>
        </View>
      </View>

      <View style={styles.amountBox}>
        <Text style={styles.amountLabel}>Total Spent</Text>
        <Text style={styles.amountValue}>${totalSpent.toFixed(2)}</Text>
      </View>

      <TouchableOpacity onPress={onViewOrders} style={styles.viewButton}>
        <Text style={styles.viewText}>View orders</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

function CustomersList({
  customers,
  pageInfo,
  onPageChange,
  onViewOrders,
}: {
  customers: CustomerRow[];
  pageInfo: PageInfo;
  onPageChange: (page: number) => void;
  onViewOrders: (customer: CustomerRow) => void;
}) {
  return (
    <View style={styles.list}>
      {customers.length === 0 ? (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyText}>No customers found</Text>
        </View>
      ) : (
        customers.map((customer) => (
          <CustomerCard
            key={customer._id}
            customer={customer}
            onViewOrders={() => onViewOrders(customer)}
          />
        ))
      )}

      <View style={styles.pagination}>
        <TouchableOpacity
          disabled={pageInfo.page <= 1}
          onPress={() => onPageChange(Math.max(1, pageInfo.page - 1))}
        >
          <Text style={[styles.pageArrow, pageInfo.page <= 1 && styles.disabledText]}>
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
    </View>
  );
}

function OrderCard({
  order,
  onPress,
}: {
  order: CustomerOrder;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity activeOpacity={0.85} onPress={onPress} style={styles.orderCard}>
      <View style={styles.orderTop}>
        <View>
          <Text style={styles.smallTitle}>ORDER</Text>
          <Text style={styles.orderNumber}>#{order.orderNumber}</Text>
        </View>

        <Text style={styles.orderAmount}>${order.totalAmount.toFixed(2)}</Text>
      </View>

      <Text numberOfLines={1} style={styles.orderDate}>
        📅 {order.orderDate}
      </Text>

      <Text numberOfLines={1} style={styles.orderAddress}>
        📍 {order.shippingAddress}
      </Text>

      <TouchableOpacity onPress={onPress} style={styles.viewButton}>
        <Text style={styles.viewText}>View details</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

function CustomerOrdersPage({
  customer,
  storeID,
  onBack,
}: {
  customer: CustomerRow;
  storeID: string;
  onBack: () => void;
}) {
  const [ordersPage, setOrdersPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const { data, isLoading, isError, error, isFetching } = useGetCustomerOrders(
    storeID,
    customer._id,
    ordersPage
  );

  const orders: CustomerOrder[] = data?.data ?? [];

  const pageInfo: PageInfo = {
    page: data?.page ?? ordersPage,
    totalPages: Math.max(1, data?.totalPages ?? 1),
    totalItems: data?.total ?? orders.length,
  };

  const selectedOrder = useMemo(
    () => orders.find((order) => order._id === selectedOrderId) ?? null,
    [orders, selectedOrderId]
  );

  const openOrder = (_id: string) => {
    setSelectedOrderId(_id);
    setOpen(true);
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.centerScreen}>
        <ActivityIndicator size="large" />
        <Text style={styles.mutedText}>Loading orders...</Text>
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView style={styles.centerScreen}>
        <Text style={styles.errorText}>Error loading customer orders</Text>
        <Text style={styles.mutedText}>
          {error instanceof Error ? error.message : "Unknown error"}
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Header
          title={`${customer.name}'s Orders`}
          subtitle="Customer paid orders and order details."
          onBack={onBack}
        />

        <View style={styles.content}>
          {isFetching && <Text style={styles.mutedText}>Updating orders...</Text>}

          {orders.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>No orders found</Text>
            </View>
          ) : (
            orders.map((order) => (
              <OrderCard
                key={order._id}
                order={order}
                onPress={() => openOrder(order._id)}
              />
            ))
          )}

          <View style={styles.pagination}>
            <TouchableOpacity
              disabled={pageInfo.page <= 1}
              onPress={() => setOrdersPage(Math.max(1, pageInfo.page - 1))}
            >
              <Text style={[styles.pageArrow, pageInfo.page <= 1 && styles.disabledText]}>
                ‹
              </Text>
            </TouchableOpacity>

            <Text style={styles.pageText}>
              {pageInfo.page} / {pageInfo.totalPages}
            </Text>

            <TouchableOpacity
              disabled={pageInfo.page >= pageInfo.totalPages}
              onPress={() =>
                setOrdersPage(Math.min(pageInfo.totalPages, pageInfo.page + 1))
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
        </View>

        <OrderDetailsModal
          open={open}
          onClose={() => setOpen(false)}
          order={selectedOrder}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

export default function CustomersPage() {
  const { storeID } = useAuth();

  const [customersPage, setCustomersPage] = useState(1);
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerRow | null>(
    null
  );

  const { data, isLoading, isError, error, isFetching } = useGetCustomers(
    storeID ?? "",
    customersPage
  );

  const customers: CustomerRow[] = data?.data ?? [];

  const pageInfo: PageInfo = {
    page: data?.page ?? customersPage,
    totalPages: Math.max(1, data?.totalPages ?? 1),
    totalItems: data?.total ?? customers.length,
  };

  if (!storeID) {
    return (
      <SafeAreaView style={styles.centerScreen}>
        <Text style={styles.errorText}>No store selected</Text>
      </SafeAreaView>
    );
  }

  if (selectedCustomer) {
    return (
      <CustomerOrdersPage
        customer={selectedCustomer}
        storeID={storeID}
        onBack={() => setSelectedCustomer(null)}
      />
    );
  }

  if (isLoading) {
    return (
      <SafeAreaView style={styles.centerScreen}>
        <ActivityIndicator size="large" />
        <Text style={styles.mutedText}>Loading customers...</Text>
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView style={styles.centerScreen}>
        <Text style={styles.errorText}>Error loading customers</Text>
        <Text style={styles.mutedText}>
          {error instanceof Error ? error.message : "Unknown error"}
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Header
          title="Customers"
          subtitle="View customers and their paid orders."
        />

        <View style={styles.content}>
          {isFetching && <Text style={styles.mutedText}>Updating customers...</Text>}

          <CustomersList
            customers={customers}
            pageInfo={pageInfo}
            onPageChange={setCustomersPage}
            onViewOrders={setSelectedCustomer}
          />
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

  backButton: {
    alignSelf: "flex-start",
    marginBottom: 12,
  },

  backText: {
    fontSize: 15,
    fontWeight: "900",
    color: "#18181b",
  },

  content: {
    paddingHorizontal: 14,
    paddingBottom: 30,
    gap: 14,
  },

  list: {
    gap: 12,
  },

  customerCard: {
    backgroundColor: "#ffffff",
    borderRadius: 26,
    padding: 16,
    borderWidth: 1,
    borderColor: "#eeeeee",
  },

  customerTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  avatarBox: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: "#18181b",
    justifyContent: "center",
    alignItems: "center",
  },

  avatarText: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "900",
  },

  customerInfo: {
    flex: 1,
  },

  customerName: {
    fontSize: 17,
    fontWeight: "900",
    color: "#18181b",
  },

  customerPhone: {
    marginTop: 4,
    fontSize: 13,
    color: "#71717a",
    fontWeight: "700",
  },

  ordersBadge: {
    backgroundColor: "#f4f4f5",
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 7,
  },

  ordersBadgeText: {
    fontSize: 11,
    fontWeight: "900",
    color: "#52525b",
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
    fontSize: 24,
    fontWeight: "900",
    color: "#18181b",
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

  orderCard: {
    backgroundColor: "#ffffff",
    borderRadius: 26,
    padding: 16,
    borderWidth: 1,
    borderColor: "#eeeeee",
  },

  orderTop: {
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

  orderNumber: {
    marginTop: 4,
    fontSize: 24,
    fontWeight: "900",
    color: "#18181b",
  },

  orderAmount: {
    fontSize: 18,
    fontWeight: "900",
    color: "#18181b",
  },

  orderDate: {
    marginTop: 14,
    fontSize: 13,
    color: "#52525b",
    fontWeight: "700",
  },

  orderAddress: {
    marginTop: 8,
    fontSize: 13,
    color: "#52525b",
    fontWeight: "700",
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
    fontSize: 30,
    fontWeight: "900",
    color: "#18181b",
  },

  close: {
    fontSize: 34,
    color: "#71717a",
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
    marginBottom: 7,
  },

  value: {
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
    flex: 1,
    fontSize: 15,
    fontWeight: "900",
    color: "#18181b",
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