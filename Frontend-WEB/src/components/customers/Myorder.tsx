import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import Navbar from "./Navbar";

// ---------------------------------------------------------------------------
// Types (mirroring backend)
// ---------------------------------------------------------------------------
export interface IOrderItem {
  name: string;
  quantity: number;
}
export interface IOrder {
  orderNumber: number;
  products: IOrderItem[];
  totalAmount: number;
  paymentStatus: "pending" | "paid";
  orderStatus: "Processing" | "Shipped" | "Delivered" | "Pending" | "Cancelled";
  shippingAddress: string;
  orderDate: string; // ISO for simplicity
}

// ---------------------------------------------------------------------------
// Demo data (replace with API)
// ---------------------------------------------------------------------------
const demoOrders: IOrder[] = [
  {
    orderNumber: 1001,
    products: [
      { name: "Nike Air Max Plus", quantity: 1 },
      { name: "Dri‑FIT Tee", quantity: 2 },
    ],
    totalAmount: 245,
    paymentStatus: "paid",
    orderStatus: "Shipped",
    shippingAddress: "123 Main St, New York, NY",
    orderDate: "2023-08-20T10:15:00Z",
  },
  {
    orderNumber: 1002,
    products: [{ name: "Air Force 1 '07", quantity: 1 }],
    totalAmount: 110,
    paymentStatus: "pending",
    orderStatus: "Processing",
    shippingAddress: "456 Broadway, New York, NY",
    orderDate: "2023-08-22T14:30:00Z",
  },
];

// ---------------------------------------------------------------------------
// Helper
// ---------------------------------------------------------------------------
const format = (n: number) => `$${n.toFixed(2)}`;
const fmtDate = (iso: string) => new Date(iso).toLocaleDateString();

// ---------------------------------------------------------------------------
export default function OrdersPage({ orders = demoOrders }: { orders?: IOrder[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div>
    <Navbar/>
    <section className="max-w-4xl mx-auto px-4 py-10 space-y-6 animate-fade-in">
      <h1 className="text-2xl font-semibold">My Orders</h1>

      {orders.map((o) => (
        <div key={o.orderNumber} className="border rounded-lg p-4">
          <div
            className="flex justify-between items-center cursor-pointer"
            onClick={() => setOpen(open === o.orderNumber ? null : o.orderNumber)}
          >
            <div className="space-y-0.5">
              <p className="font-medium">Order #{o.orderNumber}</p>
              <p className="text-xs text-gray-600">{fmtDate(o.orderDate)}</p>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <span className="uppercase tracking-wide text-gray-600 hidden sm:inline">{o.orderStatus}</span>
              {open === o.orderNumber ? <ChevronUp /> : <ChevronDown />}
            </div>
          </div>

          {open === o.orderNumber && (
            <div className="mt-4 space-y-4 text-sm">
              {/* products */}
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
                <Info label="Ship to" value={o.shippingAddress} className="sm:col-span-2" />
              </div>
            </div>
          )}
        </div>
      ))}
    </section>
    </div>
  );
}

function Info({ label, value, className = "" }: { label: string; value: string; className?: string }) {
  return (
    <div className={className}>
      <span className="text-gray-600 text-xs">{label}</span>
      <p className="text-sm font-medium leading-snug mt-0.5">{value}</p>
    </div>
  );
}
