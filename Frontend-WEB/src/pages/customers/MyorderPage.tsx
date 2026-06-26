import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useGetMyOrders } from "../../features/customers/hooks/useGetMyOrders";



export interface IOrderItem {
  name: string;
  quantity: number;
}

export interface IOrder {
  _id?: string;
  orderNumber: number;
  products: IOrderItem[];
  totalAmount: number;
  paymentStatus: "pending" | "paid";
  orderStatus:
    | "Processing"
    | "Shipped"
    | "Delivered"
    | "Pending"
    | "Cancelled";
  shippingAddress: string;
  orderDate: string;
}

const format = (n: number) => `${n.toFixed(2)} LYD`;

const fmtDate = (iso: string) => {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString();
};

function Info({
  label,
  value,
  className = "",
}: {
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <span className="text-gray-600 text-xs">{label}</span>
      <p className="text-sm font-medium leading-snug mt-0.5">{value}</p>
    </div>
  );
}

export default function OrdersPage() {
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState<number | null>(null);

  const { data, isLoading, isError } = useGetMyOrders(page);

  const orders: IOrder[] = data?.data || [];
  const totalPages = data?.totalPages || 1;

  if (isLoading) {
    return <p className="p-8">Loading orders...</p>;
  }

  if (isError) {
    return <p className="p-8 text-red-500">Failed to load orders</p>;
  }

  return (
    <section className="max-w-4xl mx-auto px-4 py-10 space-y-6 animate-fade-in">
      <h1 className="text-2xl font-semibold">My Orders</h1>

      {orders.length === 0 ? (
        <p className="text-gray-500">No orders found</p>
      ) : (
        orders.map((o) => (
          <div key={o._id || o.orderNumber} className="border rounded-lg p-4">
            <div
              className="flex justify-between items-center cursor-pointer"
              onClick={() =>
                setOpen(open === o.orderNumber ? null : o.orderNumber)
              }
            >
              <div className="space-y-0.5">
                <p className="font-medium">Order #{o.orderNumber}</p>
                <p className="text-xs text-gray-600">{fmtDate(o.orderDate)}</p>
              </div>

              <div className="flex items-center gap-4 text-sm">
                <span className="uppercase tracking-wide text-gray-600 hidden sm:inline">
                  {o.orderStatus}
                </span>

                {open === o.orderNumber ? <ChevronUp /> : <ChevronDown />}
              </div>
            </div>

            {open === o.orderNumber && (
              <div className="mt-4 space-y-4 text-sm">
                <ul className="space-y-1">
                  {o.products.map((p, i) => (
                    <li key={i} className="flex justify-between">
                      <span>{p.name}</span>
                      <span className="text-gray-600">×{p.quantity}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex justify-between border-t pt-2 font-medium">
                  <span>Total</span>
                  <span>{format(o.totalAmount)}</span>
                </div>

                <div className="grid sm:grid-cols-2 gap-2">
                  <Info label="Payment" value={o.paymentStatus} />
                  <Info label="Status" value={o.orderStatus} />
                  <Info
                    label="Ship to"
                    value={o.shippingAddress}
                    className="sm:col-span-2"
                  />
                </div>
              </div>
            )}
          </div>
        ))
      )}

      <div className="flex justify-center items-center gap-4 pt-4">
        <button
          disabled={page <= 1}
          onClick={() => {
            setPage((p) => p - 1);
            setOpen(null);
          }}
          className="px-4 py-2 border rounded disabled:opacity-40"
        >
          Previous
        </button>

        <span className="text-sm">
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page >= totalPages}
          onClick={() => {
            setPage((p) => p + 1);
            setOpen(null);
          }}
          className="px-4 py-2 border rounded disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </section>
  );
}