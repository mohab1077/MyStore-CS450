import { useMemo, useState } from "react";
import { useAuth } from "../../../contexts/AuthProvider";
import { useGetCustomers } from "../hooks/useGetCustomers";
import { useGetCustomerOrders } from "../hooks/useGetCustomerOrders";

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

function TopTabs({
  title,
  onBack,
}: {
  title: string;
  onBack?: () => void;
}) {
  return (
    <div className="flex flex-col gap-3 border-b border-zinc-200 bg-[#f7f5f2] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-3">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-medium text-zinc-900 shadow-sm transition hover:bg-zinc-50"
          >
            ← Back
          </button>
        )}

        <h1 className="text-lg font-semibold text-zinc-900">{title}</h1>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-medium text-zinc-900 shadow-sm transition-all duration-150 hover:bg-zinc-50 hover:border-zinc-400 hover:shadow active:scale-[0.96] active:bg-zinc-100"
        >
          Export data
        </button>
      </div>
    </div>
  );
}

function CustomersStatPill({
  customers,
  totalCustomers,
}: {
  customers: CustomerRow[];
  totalCustomers: number;
}) {
  const totalOrders = customers.reduce(
    (sum, c) => sum + (c.orders?.length ?? 0),
    0
  );

  const totalRevenue = customers.reduce((sum, c) => {
    return (
      sum +
      (c.orders ?? []).reduce(
        (orderSum, order) => orderSum + order.totalAmount,
        0
      )
    );
  }, 0);

  return (
    <div className="rounded-lg border border-zinc-200 bg-white px-4 py-3">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-6 text-sm text-zinc-600">
          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-zinc-900">
              {totalCustomers}
            </span>
            <span>Total customers</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-zinc-900">
              {totalOrders}
            </span>
            <span>Paid orders in this page</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-zinc-900">
              ${totalRevenue.toFixed(2)}
            </span>
            <span>Total revenue in this page</span>
          </div>
        </div>

        <div className="text-sm text-zinc-600">
          👥 View customers and open a dedicated orders page for each one
        </div>
      </div>
    </div>
  );
}

function OrdersStatPill({
  customer,
  orders,
  totalOrders,
}: {
  customer: CustomerRow;
  orders: CustomerOrder[];
  totalOrders: number;
}) {
  const totalRevenue = orders.reduce(
    (sum, order) => sum + order.totalAmount,
    0
  );

  const totalProducts = orders.reduce((sum, order) => {
    return (
      sum +
      order.products.reduce((s, item) => s + item.quantity, 0)
    );
  }, 0);

  return (
    <div className="rounded-lg border border-zinc-200 bg-white px-4 py-3">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-6 text-sm text-zinc-600">
          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-zinc-900">
              {customer.name}
            </span>
            <span>{customer.phone}</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-zinc-900">
              {totalOrders}
            </span>
            <span>Total orders</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-zinc-900">
              ${totalRevenue.toFixed(2)}
            </span>
            <span>Total spent in this page</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-zinc-900">
              {totalProducts}
            </span>
            <span>Items bought in this page</span>
          </div>
        </div>

        <div className="text-sm text-zinc-600">
          📦 All paid orders for this customer
        </div>
      </div>
    </div>
  );
}

function SearchBar({
  search,
  onSearchChange,
  placeholder,
}: {
  search: string;
  onSearchChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex h-10 w-full items-center gap-2 rounded-lg border border-zinc-300 bg-white px-3 text-zinc-500 sm:w-[260px]">
        <span className="text-sm">⌕</span>

        <input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={placeholder}
          className="w-full bg-transparent text-sm outline-none placeholder:text-zinc-400"
        />
      </div>

      <button
        type="button"
        className="h-10 rounded-lg border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-900 shadow-sm"
      >
        Columns
      </button>
    </div>
  );
}

function OrderDetailsPanel({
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
    <>
      {open && (
        <button
          type="button"
          aria-label="Close order panel overlay"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/20"
        />
      )}

      <aside
        className={`fixed right-0 top-0 z-50 h-screen w-full max-w-[560px] border-l border-zinc-200 bg-[#f7f5f2] shadow-2xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col overflow-y-auto p-4 sm:p-6">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h2 className="truncate text-2xl font-extrabold tracking-tight text-zinc-900 sm:text-[32px]">
                Order #{order.orderNumber}
              </h2>

              <div className="mt-3 inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                Paid order
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-2 text-2xl text-zinc-400 transition hover:bg-zinc-200/70 hover:text-zinc-700"
            >
              ×
            </button>
          </div>

          <div className="grid gap-y-4 text-sm text-zinc-700 sm:grid-cols-[150px_1fr] sm:gap-y-5 sm:text-[15px]">
            <span className="text-zinc-500">Order number</span>
            <span className="font-medium text-zinc-900">
              #{order.orderNumber}
            </span>

            <span className="text-zinc-500">Total amount</span>
            <span className="font-medium text-zinc-900">
              ${order.totalAmount.toFixed(2)}
            </span>

            <span className="text-zinc-500">Order date</span>
            <span className="font-medium text-zinc-900">
              {order.orderDate}
            </span>

            <span className="text-zinc-500">Shipping address</span>
            <span className="font-medium text-zinc-900">
              {order.shippingAddress}
            </span>
          </div>

          <div className="mt-8">
            <div className="mb-3 text-sm font-medium text-zinc-500">
              Products
            </div>

            <div className="space-y-3">
              {order.products.map((product, index) => {
                const productName =
                  product.name ?? "Product";

                return (
                  <div
                    key={`${productName}-${index}`}
                    className="rounded-2xl border border-zinc-200 bg-white p-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-medium text-zinc-900">
                        {productName}
                      </span>

                      <span className="text-sm text-zinc-500">
                        Qty: {product.quantity}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

function CustomersTable({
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
  const [search, setSearch] = useState("");

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();

    return customers.filter((row) => {
      return (
        q.length === 0 ||
        row.name.toLowerCase().includes(q) ||
        row.phone.toLowerCase().includes(q)
      );
    });
  }, [customers, search]);

  const currentPage = pageInfo.page;
  const totalPages = pageInfo.totalPages;
  const totalItems = pageInfo.totalItems;

  return (
    <>
      <div className="rounded-2xl border border-zinc-200 bg-white p-3 shadow-sm sm:p-4">
        <SearchBar
          search={search}
          onSearchChange={setSearch}
          placeholder="Search customer..."
        />

        <div className="mt-5 hidden overflow-x-auto md:block">
          <table className="w-full min-w-[860px] border-separate border-spacing-y-2 text-left">
            <thead>
              <tr className="text-sm text-zinc-500">
                <th className="pb-2 font-medium">Name</th>
                <th className="pb-2 font-medium">Phone</th>
                <th className="pb-2 font-medium">Paid Orders</th>
                <th className="pb-2 font-medium">Total Spent</th>
                <th className="pb-2 font-medium">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredRows.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="py-6 text-center text-sm text-zinc-500"
                  >
                    No customers found
                  </td>
                </tr>
              ) : (
                filteredRows.map((row) => {
                  const orders = row.orders ?? [];
                  const totalSpent = orders.reduce(
                    (sum, order) => sum + order.totalAmount,
                    0
                  );

                  return (
                    <tr
                      key={row._id}
                      className="text-sm text-zinc-800 hover:bg-zinc-50"
                    >
                      <td className="py-2 font-semibold">{row.name}</td>
                      <td className="py-2">{row.phone}</td>
                      <td className="py-2">{orders.length}</td>
                      <td className="py-2">${totalSpent.toFixed(2)}</td>
                      <td className="py-2">
                        <button
                          type="button"
                          onClick={() => onViewOrders(row)}
                          className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-900 transition hover:bg-zinc-50"
                        >
                          View Orders
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 space-y-3 md:hidden">
          {filteredRows.length === 0 ? (
            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-center text-sm text-zinc-500">
              No customers found
            </div>
          ) : (
            filteredRows.map((row) => {
              const orders = row.orders ?? [];
              const totalSpent = orders.reduce(
                (sum, order) => sum + order.totalAmount,
                0
              );

              return (
                <div
                  key={row._id}
                  className="rounded-xl border border-zinc-200 bg-zinc-50 p-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-left text-sm font-semibold text-zinc-900">
                        {row.name}
                      </div>

                      <p className="mt-1 text-xs text-zinc-500">
                        {row.phone}
                      </p>
                    </div>

                    <span className="inline-flex rounded-full bg-zinc-200 px-3 py-1 text-xs font-medium text-zinc-700">
                      {orders.length} orders
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs text-zinc-500">Total spent</span>
                    <span className="text-sm font-semibold text-zinc-900">
                      ${totalSpent.toFixed(2)}
                    </span>
                  </div>

                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => onViewOrders(row)}
                      className="flex-1 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-medium text-zinc-900"
                    >
                      View orders
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      <div className="mt-2 flex flex-col gap-4 border-t border-zinc-100 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center justify-center gap-8 text-zinc-400 sm:flex-1">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => onPageChange(Math.max(1, currentPage - 1))}
            className="rounded-md text-3xl transition-all duration-150 hover:scale-110 hover:text-zinc-900 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
          >
            ‹
          </button>

          <span className="text-sm text-zinc-700">
            Page {currentPage} of {totalPages} — Total {totalItems}
          </span>

          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
            className="rounded-md text-3xl transition-all duration-150 hover:scale-110 hover:text-zinc-900 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
          >
            ›
          </button>
        </div>
      </div>
    </>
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
  const [search, setSearch] = useState("");
  const [ordersPage, setOrdersPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const {
    data,
    isLoading,
    isError,
    error,
    isFetching,
  } = useGetCustomerOrders(storeID, customer._id, ordersPage);

  const orders: CustomerOrder[] = data?.data ?? [];

  const pageInfo: PageInfo = {
    page: data?.page ?? ordersPage,
    totalPages: Math.max(1, data?.totalPages ?? 1),
    totalItems: data?.total ?? orders.length,
  };

  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase();

    return orders.filter((order) => {
      return (
        q.length === 0 ||
        String(order.orderNumber).includes(q) ||
        order.shippingAddress.toLowerCase().includes(q)
      );
    });
  }, [orders, search]);

  const selectedOrder =
    orders.find((order) => order._id === selectedOrderId) ?? null;

  const openOrder = (_id: string) => {
    setSelectedOrderId(_id);
    setOpen(true);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#f7f5f2]">
        <TopTabs title={`Orders of ${customer.name}`} onBack={onBack} />
        <div className="p-4 text-sm text-zinc-600">Loading orders...</div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-[#f7f5f2]">
        <TopTabs title={`Orders of ${customer.name}`} onBack={onBack} />
        <div className="p-4 text-sm text-red-600">
          Error loading customer orders
          <p className="mt-1">
            {error instanceof Error ? error.message : "Unknown error"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f5f2]">
      <TopTabs title={`Orders of ${customer.name}`} onBack={onBack} />

      <div className="space-y-4 p-4">
        {isFetching && (
          <div className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm text-zinc-500">
            Updating orders...
          </div>
        )}

        <OrdersStatPill
          customer={customer}
          orders={orders}
          totalOrders={pageInfo.totalItems}
        />

        <div className="rounded-2xl border border-zinc-200 bg-white p-3 shadow-sm sm:p-4">
          <SearchBar
            search={search}
            onSearchChange={setSearch}
            placeholder="Search order number..."
          />

          <div className="mt-5 hidden overflow-x-auto md:block">
            <table className="w-full min-w-[900px] border-separate border-spacing-y-2 text-left">
              <thead>
                <tr className="text-sm text-zinc-500">
                  <th className="pb-2 font-medium">Order Number</th>
                  <th className="pb-2 font-medium">Products</th>
                  <th className="pb-2 font-medium">Total Amount</th>
                  <th className="pb-2 font-medium">Shipping Address</th>
                  <th className="pb-2 font-medium">Order Date</th>
                  <th className="pb-2 font-medium">Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-6 text-center text-sm text-zinc-500"
                    >
                      No orders found
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((order) => (
                    <tr
                      key={order._id}
                      className="text-sm text-zinc-800 hover:bg-zinc-50"
                    >
                      <td className="py-2 font-semibold">
                        #{order.orderNumber}
                      </td>

                      <td className="py-2">
                        <div className="space-y-1">
                          {order.products.slice(0, 2).map((product, index) => {
                            const productName =
                              product.name ??
          
                              "Product";

                            return (
                              <div
                                key={`${productName}-${index}`}
                                className="text-xs text-zinc-600"
                              >
                                {productName} × {product.quantity}
                              </div>
                            );
                          })}

                          {order.products.length > 2 && (
                            <div className="text-xs text-zinc-400">
                              +{order.products.length - 2} more
                            </div>
                          )}
                        </div>
                      </td>

                      <td className="py-2">
                        ${order.totalAmount.toFixed(2)}
                      </td>

                      <td className="py-2">{order.shippingAddress}</td>

                      <td className="py-2">{order.orderDate}</td>

                      <td className="py-2">
                        <button
                          type="button"
                          onClick={() => openOrder(order._id)}
                          className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-900 transition hover:bg-zinc-50"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="mt-4 space-y-3 md:hidden">
            {filteredOrders.length === 0 ? (
              <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-center text-sm text-zinc-500">
                No orders found
              </div>
            ) : (
              filteredOrders.map((order) => (
                <div
                  key={order._id}
                  className="rounded-xl border border-zinc-200 bg-zinc-50 p-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <button
                        type="button"
                        onClick={() => openOrder(order._id)}
                        className="truncate text-left text-sm font-semibold text-zinc-900"
                      >
                        Order #{order.orderNumber}
                      </button>

                      <p className="mt-1 text-xs text-zinc-500">
                        {order.orderDate}
                      </p>
                    </div>

                    <span className="text-sm font-semibold text-zinc-900">
                      ${order.totalAmount.toFixed(2)}
                    </span>
                  </div>

                  <div className="mt-3 text-xs text-zinc-500">
                    {order.shippingAddress}
                  </div>

                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => openOrder(order._id)}
                      className="flex-1 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-medium text-zinc-900"
                    >
                      View details
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="mt-2 flex flex-col gap-4 border-t border-zinc-100 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center justify-center gap-8 text-zinc-400 sm:flex-1">
            <button
              type="button"
              disabled={pageInfo.page <= 1}
              onClick={() =>
                setOrdersPage(Math.max(1, pageInfo.page - 1))
              }
              className="rounded-md text-3xl transition-all duration-150 hover:scale-110 hover:text-zinc-900 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
            >
              ‹
            </button>

            <span className="text-sm text-zinc-700">
              Page {pageInfo.page} of {pageInfo.totalPages} — Total{" "}
              {pageInfo.totalItems}
            </span>

            <button
              type="button"
              disabled={pageInfo.page >= pageInfo.totalPages}
              onClick={() =>
                setOrdersPage(
                  Math.min(pageInfo.totalPages, pageInfo.page + 1)
                )
              }
              className="rounded-md text-3xl transition-all duration-150 hover:scale-110 hover:text-zinc-900 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
            >
              ›
            </button>
          </div>
        </div>
      </div>

      <OrderDetailsPanel
        open={open}
        onClose={() => setOpen(false)}
        order={selectedOrder}
      />
    </div>
  );
}

export default function CustomersPage() {
  const { storeID } = useAuth();

  const [customersPage, setCustomersPage] = useState(1);
  const [selectedCustomer, setSelectedCustomer] =
    useState<CustomerRow | null>(null);

  const {
    data,
    isLoading,
    isError,
    error,
    isFetching,
  } = useGetCustomers(storeID ?? "", customersPage);

  const customers: CustomerRow[] = data?.data ?? [];

  const pageInfo: PageInfo = {
    page: data?.page ?? customersPage,
    totalPages: Math.max(1, data?.totalPages ?? 1),
    totalItems: data?.total ?? customers.length,
  };

  if (!storeID) {
    return (
      <div className="min-h-screen bg-[#f7f5f2]">
        <TopTabs title="Customers Management" />
        <div className="p-4 text-sm text-zinc-600">No store selected</div>
      </div>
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
      <div className="min-h-screen bg-[#f7f5f2]">
        <TopTabs title="Customers Management" />
        <div className="p-4 text-sm text-zinc-600">Loading customers...</div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-[#f7f5f2]">
        <TopTabs title="Customers Management" />
        <div className="p-4 text-sm text-red-600">
          Error loading customers
          <p className="mt-1">
            {error instanceof Error ? error.message : "Unknown error"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f5f2]">
      <TopTabs title="Customers Management" />

      <div className="space-y-4 p-4">
        {isFetching && (
          <div className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm text-zinc-500">
            Updating customers...
          </div>
        )}

        <CustomersStatPill
          customers={customers}
          totalCustomers={pageInfo.totalItems}
        />

        <CustomersTable
          customers={customers}
          pageInfo={pageInfo}
          onPageChange={setCustomersPage}
          onViewOrders={setSelectedCustomer}
        />
      </div>
    </div>
  );
}