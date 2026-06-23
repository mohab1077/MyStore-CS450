import React, { useState, useEffect } from "react";
import {
  Trash2 as TrashIcon,
  Heart as HeartIcon,
  ChevronDown,
  ChevronUp,
  HelpCircle,
} from "lucide-react";
import Navbar from "./Navbar";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
export interface CartItem {
  id: string;
  image: string;
  name: string;
  subtitle: string;
  color: string;
  size: string;
  quantity: number;
  price: number;
}

export interface Address {
  id: string;
  label: string; // e.g. "Home", "Work"
  line1: string;
  city: string;
  state: string;
  country: string;
}

// ---------------------------------------------------------------------------
// Demo data
// ---------------------------------------------------------------------------
const demoItems: CartItem[] = [
  {
    id: "af1",
    image:
      "https://static.nike.com/a/images/t_PDP_864_v1/f_auto,q_auto:eco/e660f24a-f7e8-429b-8913-bb589c6a0dff/air-force-1-07-shoes-5UV3d4.png",
    name: "Nike Air Force 1 '07",
    subtitle: "Men's Shoes",
    color: "White/White",
    size: "M 9 / W 10.5",
    quantity: 1,
    price: 110,
  },
];

const mockAddresses: Address[] = [
  {
    id: "addr1",
    label: "Home",
    line1: "123 Main St",
    city: "New York",
    state: "NY",
    country: "USA",
  },
  {
    id: "addr2",
    label: "Work",
    line1: "456 Broadway",
    city: "New York",
    state: "NY",
    country: "USA",
  },
];

const format = (n: number) => `$${n.toFixed(2)}`;

// ---------------------------------------------------------------------------
export default function BagPage({ initial = demoItems }: { initial?: CartItem[] }) {
  const [items, setItems] = useState<CartItem[]>(initial);
  const [promoOpen, setPromoOpen] = useState(false);
  const [code, setCode] = useState("");

  // -------- Address state fetched from API --------
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddr, setSelectedAddr] = useState<string | null>(null);

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => setAddresses(mockAddresses), 400);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (addresses.length && !selectedAddr) setSelectedAddr(addresses[0].id);
  }, [addresses, selectedAddr]);

  const updateQty = (id: string, qty: number) =>
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, quantity: qty } : i)));

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);

  const addrObj = addresses.find((a) => a.id === selectedAddr);

  return (
    <div>
    <Navbar />
    <div className="max-w-6xl mx-auto px-4 py-8 grid lg:grid-cols-[2fr_1fr] gap-12">
      {/* Items */}
      <section>
        <h2 className="text-2xl font-semibold mb-6">Bag</h2>
        {items.map((item) => (
          <article key={item.id} className="flex gap-6 mb-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.image} alt={item.name} className="w-36 h-36 object-contain rounded bg-gray-100" />
            <div className="flex-1 min-w-0">
              <div className="flex justify-between flex-wrap gap-4">
                <div>
                  <p className="font-medium leading-snug">{item.name}</p>
                  <p className="text-gray-600 text-sm">{item.subtitle}</p>
                  <p className="text-gray-600 text-sm">{item.color}</p>
                  <div className="flex items-center gap-4 mt-2 text-sm">
                    <span>Size {item.size}</span>
                    <div className="flex items-center gap-1">
                      <span>Qty</span>
                      <select
                        value={item.quantity}
                        onChange={(e) => updateQty(item.id, Number(e.target.value))}
                        className="border rounded px-1 py-0.5"
                      >
                        {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                          <option key={n}>{n}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
                <p className="font-medium">{format(item.price * item.quantity)}</p>
              </div>
              <div className="flex items-center gap-4 mt-4 text-gray-600">
                <button className="hover:text-black"><HeartIcon className="w-5 h-5" /></button>
                <button className="hover:text-black" onClick={() => setItems((p) => p.filter((x) => x.id !== item.id))}><TrashIcon className="w-5 h-5" /></button>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* Summary */}
      <aside className="lg:sticky lg:top-16">
        <h3 className="text-2xl font-semibold mb-6">Summary</h3>
        <div className="border p-6 rounded-lg space-y-6 text-sm">
          {/* Promo Code */}
          <button className="flex items-center gap-1 font-medium" onClick={() => setPromoOpen(!promoOpen)}>
            Promo Code {promoOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
          {promoOpen && (
            <div className="flex gap-2 mt-2">
              <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Enter Code" className="flex-1 border rounded px-3 py-2" />
              <button className="bg-black text-white px-4 py-2 rounded" disabled={!code.trim()}>Apply</button>
            </div>
          )}

          {/* Address selector */}
          <div className="space-y-2">
            <span className="font-medium">Shipping Address</span>
            {addresses.length ? (
              <select
                value={selectedAddr || ""}
                onChange={(e) => setSelectedAddr(e.target.value)}
                className="w-full border rounded px-3 py-2"
              >
                {addresses.map((a) => (
                  <option key={a.id} value={a.id}>{`${a.label} — ${a.line1}, ${a.city}`}</option>
                ))}
              </select>
            ) : (
              <p>Loading addresses…</p>
            )}
            {addrObj && (
              <p className="text-gray-600 text-xs">
                {addrObj.line1}, {addrObj.city}, {addrObj.state}, {addrObj.country}
              </p>
            )}
          </div>

          {/* Payment method */}
          <PaymentSection />

          <div className="space-y-3">
            <Row label="Subtotal" value={format(subtotal)} />
            <Row label="Estimated Shipping & Handling" value="$0.00" />
            <Row label="Estimated Tax" value="—" />
          </div>
          <hr />
          <Row label="Total" value={format(subtotal)} bold />

          <button className="w-full bg-black text-white rounded-full py-4 font-medium hover:opacity-90">Checkout</button>
        </div>
      </aside>
    </div>
    </div>
  );
}

function PaymentSection() {
  const [method, setMethod] = useState<"USDT" | "VISA">("USDT");
  return (
    <div className="space-y-2">
      <span className="font-medium">Payment Method</span>
      <div className="flex gap-4 items-center mt-1 text-sm">
        <label className="flex items-center gap-1">
          <input type="radio" name="pay" value="USDT" checked={method === "USDT"} onChange={() => setMethod("USDT")}/> USDT
        </label>
        <label className="flex items-center gap-1">
          <input type="radio" name="pay" value="VISA" checked={method === "VISA"} onChange={() => setMethod("VISA")}/> VISA
        </label>
      </div>
    </div>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className={bold ? "font-medium" : "text-gray-600"}>{label}</span>
      <span className={bold ? "font-medium" : ""}>{value}</span>
    </div>
  );
}
