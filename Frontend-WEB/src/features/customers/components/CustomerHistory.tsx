import { useMemo, useState } from "react";

type OrderItem = {
  productname: string;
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
  orders: CustomerOrder[];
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

function CustomersStatPill({ customers }: { customers: CustomerRow[] }) {
  const totalOrders = customers.reduce((sum, c) => sum + c.orders.length, 0);
  const totalRevenue = customers.reduce(
    (sum, c) => sum + c.orders.reduce((orderSum, order) => orderSum + order.totalAmount, 0),
    0
  );

  return (
    <div className="rounded-lg border border-zinc-200 bg-white px-4 py-3">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-6 text-sm text-zinc-600">
          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-zinc-900">{customers.length}</span>
            <span>Total customers</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-zinc-900">{totalOrders}</span>
            <span>Paid orders</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-zinc-900">${totalRevenue.toFixed(2)}</span>
            <span>Total revenue</span>
          </div>
        </div>

        <div className="text-sm text-zinc-600">👥 View customers and open a dedicated orders page for each one</div>
      </div>
    </div>
  );
}

function OrdersStatPill({ customer }: { customer: CustomerRow }) {
  const totalRevenue = customer.orders.reduce((sum, order) => sum + order.totalAmount, 0);
  const totalProducts = customer.orders.reduce(
    (sum, order) => sum + order.products.reduce((s, item) => s + item.quantity, 0),
    0
  );

  return (
    <div className="rounded-lg border border-zinc-200 bg-white px-4 py-3">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-6 text-sm text-zinc-600">
          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-zinc-900">{customer.name}</span>
            <span>{customer.phone}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-zinc-900">{customer.orders.length}</span>
            <span>Total orders</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-zinc-900">${totalRevenue.toFixed(2)}</span>
            <span>Total spent</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-zinc-900">{totalProducts}</span>
            <span>Items bought</span>
          </div>
        </div>

        <div className="text-sm text-zinc-600">📦 All paid orders for this customer</div>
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
            <span className="font-medium text-zinc-900">#{order.orderNumber}</span>

            <span className="text-zinc-500">Total amount</span>
            <span className="font-medium text-zinc-900">${order.totalAmount.toFixed(2)}</span>

            <span className="text-zinc-500">Order date</span>
            <span className="font-medium text-zinc-900">{order.orderDate}</span>

            <span className="text-zinc-500">Shipping address</span>
            <span className="font-medium text-zinc-900">{order.shippingAddress}</span>
          </div>

          <div className="mt-8">
            <div className="mb-3 text-sm font-medium text-zinc-500">Products</div>
            <div className="space-y-3">
              {order.products.map((product, index) => (
                <div key={`${product.productname}-${index}`} className="rounded-2xl border border-zinc-200 bg-white p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-medium text-zinc-900">{product.productname}</span>
                    <span className="text-sm text-zinc-500">Qty: {product.quantity}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

function CustomersTable({
  customers,
  onViewOrders,
}: {
  customers: CustomerRow[];
  onViewOrders: (customer: CustomerRow) => void;
}) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return customers.filter(
      (row) =>
        q.length === 0 ||
        row.name.toLowerCase().includes(q) ||
        row.phone.toLowerCase().includes(q)
    );
  }, [customers, search]);

  const pageSize = 6;
  const totalPages = Math.max(1, Math.ceil(filteredRows.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginatedRows = filteredRows.slice((safePage - 1) * pageSize, safePage * pageSize);

  return (
    <>
      <div className="rounded-2xl border border-zinc-200 bg-white p-3 shadow-sm sm:p-4">
        <SearchBar
          search={search}
          onSearchChange={(value) => {
            setSearch(value);
            setPage(1);
          }}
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
              {paginatedRows.map((row) => (
                <tr key={row._id} className="text-sm text-zinc-800 hover:bg-zinc-50">
                  <td className="py-2 font-semibold">{row.name}</td>
                  <td className="py-2">{row.phone}</td>
                  <td className="py-2">{row.orders.length}</td>
                  <td className="py-2">
                    ${row.orders.reduce((sum, order) => sum + order.totalAmount, 0).toFixed(2)}
                  </td>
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
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 space-y-3 md:hidden">
          {paginatedRows.map((row) => (
            <div key={row._id} className="rounded-xl border border-zinc-200 bg-zinc-50 p-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="truncate text-left text-sm font-semibold text-zinc-900">{row.name}</div>
                  <p className="mt-1 text-xs text-zinc-500">{row.phone}</p>
                </div>

                <span className="inline-flex rounded-full bg-zinc-200 px-3 py-1 text-xs font-medium text-zinc-700">
                  {row.orders.length} orders
                </span>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <span className="text-xs text-zinc-500">Total spent</span>
                <span className="text-sm font-semibold text-zinc-900">
                  ${row.orders.reduce((sum, order) => sum + order.totalAmount, 0).toFixed(2)}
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
          ))}
        </div>
      </div>

      <div className="mt-2 flex flex-col gap-4 border-t border-zinc-100 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center justify-center gap-8 text-zinc-400 sm:flex-1">
          <button
            type="button"
            onClick={() => setPage((prev) => Math.max(1, prev - 1))}
            className="rounded-md text-3xl transition-all duration-150 hover:scale-110 hover:text-zinc-900 active:scale-95"
          >
            ‹
          </button>
          <span className="text-sm text-zinc-700">
            {filteredRows.length === 0 ? 0 : (safePage - 1) * pageSize + 1}-{Math.min(safePage * pageSize, filteredRows.length)} of {filteredRows.length}
          </span>
          <button
            type="button"
            onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
            className="rounded-md text-3xl transition-all duration-150 hover:scale-110 hover:text-zinc-900 active:scale-95"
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
  onBack,
}: {
  customer: CustomerRow;
  onBack: () => void;
}) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase();
    return customer.orders.filter(
      (order) =>
        q.length === 0 ||
        String(order.orderNumber).includes(q) ||
        order.shippingAddress.toLowerCase().includes(q)
    );
  }, [customer.orders, search]);

  const pageSize = 5;
  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginatedOrders = filteredOrders.slice((safePage - 1) * pageSize, safePage * pageSize);
  const selectedOrder = customer.orders.find((order) => order._id === selectedOrderId) ?? null;

  const openOrder = (_id: string) => {
    setSelectedOrderId(_id);
    setOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#f7f5f2]">
      <TopTabs title={`Orders of ${customer.name}`} onBack={onBack} />
      <div className="space-y-4 p-4">
        <OrdersStatPill customer={customer} />

        <div className="rounded-2xl border border-zinc-200 bg-white p-3 shadow-sm sm:p-4">
          <SearchBar
            search={search}
            onSearchChange={(value) => {
              setSearch(value);
              setPage(1);
            }}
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
                {paginatedOrders.map((order) => (
                  <tr key={order._id} className="text-sm text-zinc-800 hover:bg-zinc-50">
                    <td className="py-2 font-semibold">#{order.orderNumber}</td>
                    <td className="py-2">
                      <div className="space-y-1">
                        {order.products.slice(0, 2).map((product, index) => (
                          <div key={`${product.productname}-${index}`} className="text-xs text-zinc-600">
                            {product.productname} × {product.quantity}
                          </div>
                        ))}
                        {order.products.length > 2 && (
                          <div className="text-xs text-zinc-400">+{order.products.length - 2} more</div>
                        )}
                      </div>
                    </td>
                    <td className="py-2">${order.totalAmount.toFixed(2)}</td>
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
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 space-y-3 md:hidden">
            {paginatedOrders.map((order) => (
              <div key={order._id} className="rounded-xl border border-zinc-200 bg-zinc-50 p-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => openOrder(order._id)}
                      className="truncate text-left text-sm font-semibold text-zinc-900"
                    >
                      Order #{order.orderNumber}
                    </button>
                    <p className="mt-1 text-xs text-zinc-500">{order.orderDate}</p>
                  </div>
                  <span className="text-sm font-semibold text-zinc-900">${order.totalAmount.toFixed(2)}</span>
                </div>

                <div className="mt-3 text-xs text-zinc-500">{order.shippingAddress}</div>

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
            ))}
          </div>
        </div>

        <div className="mt-2 flex flex-col gap-4 border-t border-zinc-100 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center justify-center gap-8 text-zinc-400 sm:flex-1">
            <button
              type="button"
              onClick={() => setPage((prev) => Math.max(1, prev - 1))}
              className="rounded-md text-3xl transition-all duration-150 hover:scale-110 hover:text-zinc-900 active:scale-95"
            >
              ‹
            </button>
            <span className="text-sm text-zinc-700">
              {filteredOrders.length === 0 ? 0 : (safePage - 1) * pageSize + 1}-{Math.min(safePage * pageSize, filteredOrders.length)} of {filteredOrders.length}
            </span>
            <button
              type="button"
              onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
              className="rounded-md text-3xl transition-all duration-150 hover:scale-110 hover:text-zinc-900 active:scale-95"
            >
              ›
            </button>
          </div>
        </div>
      </div>

      <OrderDetailsPanel open={open} onClose={() => setOpen(false)} order={selectedOrder} />
    </div>
  );
}

export default function CustomersPage() {
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerRow | null>(null);

  const [customers] = useState<CustomerRow[]>([
    {
      _id: "1",
      name: "Ahmed Ali",
      phone: "+218912345678",
      orders: [
        {
          _id: "o1",
          orderNumber: 1001,
          products: [
            { productname: "Nike Air Max", quantity: 2 },
            { productname: "Cap", quantity: 1 },
          ],
          totalAmount: 255,
          shippingAddress: "Tripoli, Libya",
          orderDate: "Jan 21, 2026",
        },
        {
          _id: "o2",
          orderNumber: 1002,
          products: [{ productname: "T-Shirt", quantity: 3 }],
          totalAmount: 135,
          shippingAddress: "Tripoli, Libya",
          orderDate: "Jan 25, 2026",
        },
        {
          _id: "o5",
          orderNumber: 1005,
          products: [{ productname: "Socks", quantity: 5 }],
          totalAmount: 50,
          shippingAddress: "Tripoli, Libya",
          orderDate: "Jan 28, 2026",
        },
      ],
    },
    {
      _id: "2",
      name: "Sara Mohamed",
      phone: "+218923456789",
      orders: [
        {
          _id: "o3",
          orderNumber: 1003,
          products: [{ productname: "Smart Watch", quantity: 1 }],
          totalAmount: 340,
          shippingAddress: "Benghazi, Libya",
          orderDate: "Jan 23, 2026",
        },
      ],
    },
    {
      _id: "3",
      name: "Yousef Salem",
      phone: "+218934567890",
      orders: [
        {
          _id: "o4",
          orderNumber: 1004,
          products: [
            { productname: "Shoes", quantity: 1 },
            { productname: "Socks", quantity: 4 },
          ],
          totalAmount: 175,
          shippingAddress: "Misrata, Libya",
          orderDate: "Jan 26, 2026",
        },
      ],
    },
  ]);

  if (selectedCustomer) {
    return <CustomerOrdersPage customer={selectedCustomer} onBack={() => setSelectedCustomer(null)} />;
  }

  return (
    <div className="min-h-screen bg-[#f7f5f2]">
      <TopTabs title="Customers Management" />
      <div className="space-y-4 p-4">
        <CustomersStatPill customers={customers} />
        <CustomersTable customers={customers} onViewOrders={setSelectedCustomer} />
      </div>
    </div>
  );
}
