import { useMemo, useState } from "react";

type OrderItem = {
  id: string;
  name: string;
  quantity: number;
  category: string;
  attributes: string[];
};

type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled";
type PaymentStatus = "paid" | "unpaid" | "refunded";

type OrderRow = {
  id: string;
  orderNumber: string;
  customerEmail: string;
  totalAmount: number;
  date: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  shippingAddress: string;
  deliveryType: string;
  items: OrderItem[];
};

type OrderSidePanelProps = {
  open: boolean;
  onClose: () => void;
  order: OrderRow | null;
};

function OrderSidePanel({ open, onClose, order }: OrderSidePanelProps) {
  const [activeTab, setActiveTab] = useState<"details" | "products">("details");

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
        className={`fixed right-0 top-0 z-50 h-screen w-full max-w-[580px] border-l border-zinc-200 bg-[#f7f5f2] shadow-2xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col overflow-y-auto p-4 sm:p-6">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h2 className="truncate text-2xl font-extrabold tracking-tight text-zinc-900 sm:text-[34px]">
                {order.orderNumber}
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                <StatusBadge status={order.status} />
                <PaymentBadge status={order.paymentStatus} />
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
            <span className="text-zinc-500">Customer email</span>
            <span className="font-medium break-all text-zinc-900">{order.customerEmail}</span>

            <span className="text-zinc-500">Created at</span>
            <span className="font-medium text-zinc-900">{order.date}</span>

            <span className="text-zinc-500">Delivery type</span>
            <span className="font-medium text-zinc-900">{order.deliveryType}</span>

            <span className="text-zinc-500">Shipping address</span>
            <span className="font-medium text-zinc-900">{order.shippingAddress}</span>

            <span className="text-zinc-500">Total items</span>
            <span className="font-medium text-zinc-900">
              {order.items.reduce((sum, item) => sum + item.quantity, 0)}
            </span>

            <span className="text-zinc-500">Total amount</span>
            <span className="font-medium text-zinc-900">${order.totalAmount.toFixed(2)}</span>
          </div>

          <div className="mt-8 flex items-end gap-8 border-b border-zinc-200">
            <button
              type="button"
              onClick={() => setActiveTab("details")}
              className={`border-b-2 pb-3 text-base transition sm:text-lg ${
                activeTab === "details"
                  ? "border-zinc-900 font-semibold text-zinc-900"
                  : "border-transparent text-zinc-500"
              }`}
            >
              Details
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("products")}
              className={`border-b-2 pb-3 text-base transition sm:text-lg ${
                activeTab === "products"
                  ? "border-zinc-900 font-semibold text-zinc-900"
                  : "border-transparent text-zinc-500"
              }`}
            >
              Products
            </button>
          </div>

          {activeTab === "details" ? (
            <div className="mt-6 space-y-4">
              <div className="rounded-2xl border border-zinc-200 bg-white p-4">
                <div className="text-sm text-zinc-500">Order note</div>
                <div className="mt-2 text-sm text-zinc-800 sm:text-base">
                  Order created successfully and ready for processing.
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              {order.items.map((item) => (
                <div key={item.id} className="rounded-2xl border border-zinc-200 bg-white p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-zinc-900 sm:text-lg">{item.name}</h3>
                      <p className="mt-1 text-sm text-zinc-500">Category: {item.category}</p>
                    </div>

                    <span className="shrink-0 rounded-full bg-zinc-100 px-3 py-1 text-sm font-medium text-zinc-700">
                      Qty: {item.quantity}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.attributes.map((attribute) => (
                      <span
                        key={attribute}
                        className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs text-zinc-700 sm:text-sm"
                      >
                        {attribute}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </>
  );
}

function StatusBadge({ status }: { status: OrderStatus }) {
  const styles: Record<OrderStatus, string> = {
    pending: "bg-amber-100 text-amber-700",
    processing: "bg-blue-100 text-blue-700",
    shipped: "bg-violet-100 text-violet-700",
    delivered: "bg-emerald-100 text-emerald-700",
    cancelled: "bg-rose-100 text-rose-700",
  };

  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium capitalize sm:text-sm ${styles[status]}`}>
      {status}
    </span>
  );
}

function PaymentBadge({ status }: { status: PaymentStatus }) {
  const styles: Record<PaymentStatus, string> = {
    paid: "bg-emerald-100 text-emerald-700",
    unpaid: "bg-zinc-200 text-zinc-700",
    refunded: "bg-orange-100 text-orange-700",
  };

  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium capitalize sm:text-sm ${styles[status]}`}>
      {status}
    </span>
  );
}

function SearchAndFilters({
  search,
  onSearchChange,
}: {
  search: string;
  onSearchChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="flex h-10 w-full items-center gap-2 rounded-lg border border-zinc-300 bg-white px-3 text-zinc-500 sm:w-[260px]">
          <span className="text-sm">⌕</span>
          <input
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search order or email..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-zinc-400"
          />
        </div>

        <button
          type="button"
          className="h-10 rounded-lg border border-zinc-300 bg-white px-4 text-sm font-medium text-zinc-900 shadow-sm shadow-sm transition-all duration-150
hover:bg-zinc-50 hover:border-zinc-400 hover:shadow
active:scale-[0.96] active:bg-zinc-100
"
        >
          Filter
        </button>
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

function OrdersTable() {
  const [open, setOpen] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const [rows, setRows] = useState<OrderRow[]>([
    {
      id: "1",
      orderNumber: "#ORD-2026-00124",
      customerEmail: "customer1@example.com",
      totalAmount: 230,
      date: "Jan 21, 2026 - 4:36 PM",
      status: "pending",
      paymentStatus: "paid",
      shippingAddress: "Tripoli, Libya",
      deliveryType: "Home delivery",
      items: [
        {
          id: "1-1",
          name: "Nike Air Max",
          quantity: 2,
          category: "Shoes",
          attributes: ["Color: Black", "Size: 42"],
        },
      ],
    },
    {
      id: "2",
      orderNumber: "#ORD-2026-00125",
      customerEmail: "customer2@example.com",
      totalAmount: 120,
      date: "Jan 22, 2026 - 10:15 AM",
      status: "processing",
      paymentStatus: "unpaid",
      shippingAddress: "Benghazi, Libya",
      deliveryType: "Store pickup",
      items: [
        {
          id: "2-1",
          name: "Cotton T-Shirt",
          quantity: 1,
          category: "Clothing",
          attributes: ["Color: White", "Size: L"],
        },
        {
          id: "2-2",
          name: "Cap",
          quantity: 1,
          category: "Accessories",
          attributes: ["Color: Black"],
        },
      ],
    },
    {
      id: "3",
      orderNumber: "#ORD-2026-00126",
      customerEmail: "customer3@example.com",
      totalAmount: 340,
      date: "Jan 23, 2026 - 9:20 AM",
      status: "shipped",
      paymentStatus: "paid",
      shippingAddress: "Misrata, Libya",
      deliveryType: "Home delivery",
      items: [
        {
          id: "3-1",
          name: "Smart Watch",
          quantity: 1,
          category: "Electronics",
          attributes: ["Color: Silver"],
        },
      ],
    },
  ]);

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return rows;

    return rows.filter(
      (row) =>
        row.orderNumber.toLowerCase().includes(q) ||
        row.customerEmail.toLowerCase().includes(q) ||
        row.shippingAddress.toLowerCase().includes(q)
    );
  }, [rows, search]);

  const selectedOrder = rows.find((row) => row.id === selectedOrderId) ?? null;

  const updateOrderStatus = (id: string, newStatus: OrderStatus) => {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, status: newStatus } : row))
    );
  };

  const cycleStatus = (id: string) => {
    const flow: OrderStatus[] = ["pending", "processing", "shipped", "delivered", "cancelled"];

    setRows((prev) =>
      prev.map((row) => {
        if (row.id !== id) return row;
        const currentIndex = flow.indexOf(row.status);
        const nextStatus = flow[(currentIndex + 1) % flow.length];
        return { ...row, status: nextStatus };
      })
    );
  };

  const openOrder = (id: string) => {
    setSelectedOrderId(id);
    setOpen(true);
  };

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-3 shadow-sm sm:p-4">
      <SearchAndFilters search={search} onSearchChange={setSearch} />

      <div className="mt-5 hidden overflow-x-auto md:block">
        <table className="w-full min-w-[920px] border-separate border-spacing-y-2 text-left">
          <thead>
            <tr className="text-sm text-zinc-500">
              <th className="pb-2 font-medium">Order Number</th>
              <th className="pb-2 font-medium">Total Amount</th>
              <th className="pb-2 font-medium">Date</th>
              <th className="pb-2 font-medium">Status</th>
              <th className="pb-2 font-medium">Payment Status</th>
              <th className="pb-2 font-medium">Shipping Address</th>
              <th className="pb-2 font-medium">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredRows.map((row) => (
              <tr
                key={row.id}
                className="rounded-xl text-sm text-zinc-800 hover:bg-zinc-50"
              >
                <td className="py-2 font-semibold">{row.orderNumber}</td>
                <td className="py-2">${row.totalAmount.toFixed(2)}</td>
                <td className="py-2">{row.date}</td>
                <td className="py-2">
                  <button type="button" onClick={() => cycleStatus(row.id)}>
                    <StatusBadge status={row.status} />
                  </button>
                </td>
                <td className="py-2">
                  <PaymentBadge status={row.paymentStatus} />
                </td>
                <td className="py-2 text-zinc-600">{row.shippingAddress}</td>
                <td className="py-2">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => openOrder(row.id)}
                      className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-900 transition hover:bg-zinc-50"
                    >
                      View
                    </button>

                    <select
                      value={row.status}
                      onChange={(e) => updateOrderStatus(row.id, e.target.value as OrderStatus)}
                      className="rounded-lg border border-zinc-300 bg-white px-2 py-1.5 text-xs outline-none"
                    >
                      <option value="pending">pending</option>
                      <option value="processing">processing</option>
                      <option value="shipped">shipped</option>
                      <option value="delivered">delivered</option>
                      <option value="cancelled">cancelled</option>
                    </select>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 space-y-3 md:hidden">
        {filteredRows.map((row) => (
          <div
            key={row.id}
            className="rounded-xl border border-zinc-200 bg-zinc-50 p-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <button
                  type="button"
                  onClick={() => openOrder(row.id)}
                  className="truncate text-sm font-semibold text-zinc-900"
                >
                  {row.orderNumber}
                </button>
                <p className="mt-1 break-all text-xs text-zinc-500">{row.customerEmail}</p>
              </div>

              <StatusBadge status={row.status} />
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3 text-xs text-zinc-600">
              <div>
                <div className="text-zinc-400">Total</div>
                <div className="mt-1 font-medium text-zinc-900">${row.totalAmount.toFixed(2)}</div>
              </div>

              <div>
                <div className="text-zinc-400">Payment</div>
                <div className="mt-1">
                  <PaymentBadge status={row.paymentStatus} />
                </div>
              </div>

              <div className="col-span-2">
                <div className="text-zinc-400">Date</div>
                <div className="mt-1 text-zinc-900">{row.date}</div>
              </div>

              <div className="col-span-2">
                <div className="text-zinc-400">Shipping</div>
                <div className="mt-1 text-zinc-900">{row.shippingAddress}</div>
              </div>
            </div>

            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => openOrder(row.id)}
                className="flex-1 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-medium text-zinc-900"
              >
                View details
              </button>

              <select
                value={row.status}
                onChange={(e) => updateOrderStatus(row.id, e.target.value as OrderStatus)}
                className="flex-1 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs outline-none"
              >
                <option value="pending">pending</option>
                <option value="processing">processing</option>
                <option value="shipped">shipped</option>
                <option value="delivered">delivered</option>
                <option value="cancelled">cancelled</option>
              </select>
            </div>
          </div>
        ))}
      </div>

      <OrderSidePanel open={open} onClose={() => setOpen(false)} order={selectedOrder} />
    </div>
  );
}

function TopTabs() {
  return (
    <div className="flex flex-col gap-3 border-b border-zinc-200 bg-[#f7f5f2] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-lg font-semibold text-zinc-900">Order Management</h1>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-medium text-zinc-900 shadow-sm transition-all duration-150 hover:bg-zinc-50 hover:border-zinc-400 hover:shadow active:scale-[0.96] active:bg-zinc-100"
        >
          + Add New Order
        </button>
      </div>
    </div>
  );
}

function StatPill() {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white px-4 py-3">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-6 text-sm text-zinc-600">
          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-zinc-900">24</span>
            <span>Total orders</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-zinc-900">8</span>
            <span className="text-emerald-600 text-xs font-medium">+33%</span>
            <span>Delivered</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-zinc-900">5</span>
            <span className="text-amber-600 text-xs font-medium">Pending</span>
            <span>Need action</span>
          </div>
        </div>

        <div className="text-sm text-zinc-600">
          📦 Track and manage your recent orders
        </div>
      </div>
    </div>
  );
}

export default function TraderHome() {
  return (
    <div className="min-h-screen bg-[#f7f5f2]">
      <TopTabs />
      <div className="space-y-4 p-4">
        <StatPill />
        <OrdersTable />
      </div>
       <div className="mt-1 flex flex-col gap-4 border-t border-zinc-100 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center justify-center gap-8 text-zinc-400 sm:flex-1">
                    <button type="button" className="text-3xl transition-all duration-150
hover:text-zinc-900 hover:scale-110
active:scale-95
 rounded-md ">‹</button>
                    <span className="text-sm text-zinc-700">1-4 of 4</span>
                    <button type="button" className="text-3xl transition-all duration-150
hover:text-zinc-900 hover:scale-110
active:scale-95
 rounded-md">›</button>
                </div>
            </div>
    </div>
  );
}