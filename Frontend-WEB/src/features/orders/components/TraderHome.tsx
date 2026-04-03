import { useState } from "react";

type OrderItem = {
  id: string;
  name: string;
  quantity: number;
  category: string;
  attributes: string[];
};

type OrderSidePanelProps = {
  open: boolean;
  onClose: () => void;
  orderNumber: string;
  customerEmail: string;
  createdAt: string;
  paymentStatus: string;
  deliveryType: string;
  totalItems: number;
  items: OrderItem[];
};

function OrderSidePanel({
  open,
  onClose,
  orderNumber,
  customerEmail,
  createdAt,
  paymentStatus,
  deliveryType,
  totalItems,
  items,
}: OrderSidePanelProps) {
  const [activeTab, setActiveTab] = useState<"details" | "products">("details");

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
        <div className="flex h-full flex-col overflow-y-auto p-6">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <h2 className="text-[34px] font-extrabold tracking-tight text-zinc-900">{orderNumber}</h2>
              <span className="mt-3 inline-flex rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-700">
                {paymentStatus}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-2 text-2xl text-zinc-400 transition hover:bg-zinc-200/70 hover:text-zinc-700"
            >
              ×
            </button>
          </div>

          <div className="grid grid-cols-[170px_1fr] gap-y-5 text-[15px] text-zinc-700">
            <span className="text-zinc-500">Customer email</span>
            <span className="font-medium text-zinc-900">{customerEmail}</span>

            <span className="text-zinc-500">Created at</span>
            <span className="font-medium text-zinc-900">{createdAt}</span>

            <span className="text-zinc-500">Delivery type</span>
            <span className="font-medium text-zinc-900">{deliveryType}</span>

            <span className="text-zinc-500">Total items</span>
            <span className="font-medium text-zinc-900">{totalItems}</span>
          </div>

          <div className="mt-10 flex items-end gap-8 border-b border-zinc-200">
            <button
              type="button"
              onClick={() => setActiveTab("details")}
              className={`border-b-2 pb-4 text-xl transition ${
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
              className={`border-b-2 pb-4 text-xl transition ${
                activeTab === "products"
                  ? "border-zinc-900 font-semibold text-zinc-900"
                  : "border-transparent text-zinc-500"
              }`}
            >
              Products
            </button>
          </div>

          {activeTab === "details" ? (
            <div className="mt-8 space-y-4">
              <div className="rounded-2xl border border-zinc-200 bg-white p-4">
                <div className="text-sm text-zinc-500">Order note</div>
                <div className="mt-2 text-base text-zinc-800">
                  Order created successfully and ready for processing.
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-8 space-y-4">
              {items.map((item) => (
                <div key={item.id} className="rounded-2xl border border-zinc-200 bg-white p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-zinc-900">{item.name}</h3>
                      <p className="mt-1 text-sm text-zinc-500">Category: {item.category}</p>
                    </div>
                    <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm font-medium text-zinc-700">
                      Qty: {item.quantity}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.attributes.map((attribute) => (
                      <span
                        key={attribute}
                        className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-sm text-zinc-700"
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

function TopTabs() {
    const tabs = ["Contacts", "Integrations"];
    const [activeTab, setActiveTab] = useState("Contacts");

    return (
        <div className="flex flex-col gap-3 border-b border-zinc-200 bg-[#f7f5f2] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-lg font-semibold text-zinc-900">Order Management</h1>


            </div>

            <div className="flex flex-wrap items-center gap-2">
                <button
                    type="button"
                    className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-medium text-zinc-900 shadow-sm transition-all duration-150
hover:bg-zinc-50 hover:border-zinc-400 hover:shadow
active:scale-[0.96] active:bg-zinc-100
"
                >
                    + Add New Order
                </button>


            </div>
        </div>
    );
}

function StatPill() {
    return (
        <div className="rounded-full border border-zinc-200 bg-white px-4 py-3">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-wrap items-center gap-6 text-sm text-zinc-600">
                    <div className="flex items-center gap-2">
                        <span className="text-lg font-semibold text-zinc-900">4</span>
                        <span>Total audience</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="text-lg font-semibold text-zinc-900">4</span>
                        <span className="text-emerald-600 text-xs font-medium">+400%</span>
                        <span>Contacts</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <span className="text-lg font-semibold text-zinc-900">4</span>
                        <span className="text-emerald-600 text-xs font-medium">+400%</span>
                        <span>Last 7 days</span>
                    </div>
                </div>


            </div>
        </div>
    );
}

function SearchAndFilters() {
    return (
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between ml-4" >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="flex h-9 w-full min-w-[280px] items-center gap-3 rounded-2xl border border-zinc-300 bg-white px-5 text-zinc-500 sm:w-[360px]">
                    <span className="text-sm">⌕</span>
                    <input
                        placeholder="Filter by Order Number..."
                        className="w-full bg-transparent text-sm outline-none placeholder:text-zinc-400"
                    />
                </div>
                <button
                    type="button"
                    className="h-9 rounded-full border border-zinc-300 bg-white px-6 text-sm font-medium text-zinc-900 shadow-sm shadow-sm transition-all duration-150
hover:bg-zinc-50 hover:border-zinc-400 hover:shadow
active:scale-[0.96] active:bg-zinc-100
"
                >
                    Search
                </button>
            </div>

        </div>
    );
}

function ContactsTable() {
    const rows = [
        {
            email: "samanthalee@gmail.com",
            addedOn: "Jan 22, 2026",
            addedFrom: "Subscribe Prompt",
            country: "🇮🇩 Indonesia",
            city: "Unknown",
            source: "🌐 Direct",
        },
        {
            email: "jdoe.mobbin@gmail.com",
            addedOn: "Jan 21, 2026",
            addedFrom: "Subscribe Prompt",
            country: "🇺🇸 United States",
            city: "Unknown",
            source: "🌐 Direct",
        },
        {
            email: "jsmith.mobbin@gmail.com",
            addedOn: "Jan 21, 2026",
            addedFrom: "Subscribe Prompt",
            country: "🇺🇸 United States",
            city: "Unknown",
            source: "🌐 Direct",
        },
        {
            email: "alexsmith.mobbin@gmail.com",
            addedOn: "Jan 21, 2026",
            addedFrom: "Subscribe Prompt",
            country: "🇺🇸 United States",
            city: "Unknown",
            source: "🌐 Direct",
        },
    ];
    const sampleItems = [
    {
      id: "1",
      name: "Nike Air Max",
      quantity: 2,
      category: "Shoes",
      attributes: ["Color: Black", "Size: 42"],
    },
    {
      id: "2",
      name: "Cotton T-Shirt",
      quantity: 1,
      category: "Clothing",
      attributes: ["Color: White", "Size: L"],
    },
  ];
    const [open, setOpen] = useState(false);

    return (
        <div className="rounded-[32px] border border-zinc-200 bg-white p-3 shadow-sm ">
            <SearchAndFilters />

            <div className="mt-8 overflow-x-auto ml-4">
                <table className="min-w-[1000px] w-full border-separate border-spacing-y-2 text-left ">
                    <thead>
                        <tr className="text-sm text-zinc-500">
                            <th className="pb-2 font-medium">Order Number</th>
                            <th className="pb-2 font-medium">Total Amount</th>
                            <th className="pb-2 font-medium">Date</th>
                            <th className="pb-2 font-medium">Status</th>
                            <th className="pb-2 font-medium">Payment Status</th>
                            <th className="pb-2 font-medium">shipping Address</th>
                            
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row) => (
                            <tr key={row.email} className="text-sm text-zinc-800" onClick={()=>setOpen(true)}>
                                <td className="py-1 font-semibold">{row.email}</td>
                                <td className="py-1">{row.addedOn}</td>
                                <td className="py-1 leading-8">{row.addedFrom}</td>
                                <td className="py-1">{row.country}</td>
                                <td className="py-1 text-zinc-500">{row.city}</td>
                                <td className="py-1">{row.source}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        {open && <OrderSidePanel
        open={open}
        onClose={() => setOpen(false)}
        orderNumber="#ORD-2026-00124"
        customerEmail="customer@example.com"
        createdAt="Jan 21, 2026 - 4:36 PM"
        paymentStatus="Paid"
        deliveryType="Home delivery"
        totalItems={3}
        items={sampleItems}
      />}
        </div>
    );
}



export default function TraderHome() {
  

    return (
        <div className="min-h-screen bg-[#f7f5f2]">
            <TopTabs />
            <div className="space-y-3 p-4 ">
                <StatPill />
                <ContactsTable />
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

