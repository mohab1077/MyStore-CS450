import { useState } from "react";

type PaymentMethod = "cash" | "stripe" | "moamalat" | "Lypay";

type PaymentItem = {
  id: PaymentMethod;
  label: string;
  image: string;
  enabled: boolean;
  bg: string;
};

function PaymentCard({
  item,
  onToggle,
}: {
  item: PaymentItem;
  onToggle: (id: PaymentMethod) => void;
}) {
  return (
    <div className="flex items-center justify-between rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <div className="flex items-center gap-4">
        <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${item.bg}`}>
          <img src={item.image} alt={item.label} className="h-10 w-10 object-contain" />
        </div>

        <div>
          <div className="text-base font-semibold text-zinc-900">{item.label}</div>
          <div className="text-sm text-zinc-500">Payment method</div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onToggle(item.id)}
        className={`rounded-full px-5 py-2 text-sm font-semibold transition-all duration-150 ${
          item.enabled
            ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
            : "bg-rose-100 text-rose-700 hover:bg-rose-200"
        }`}
      >
        {item.enabled ? "Open" : "Closed"}
      </button>
    </div>
  );
}

export default function PaymentsMethodsComponent() {
  const [payments, setPayments] = useState<PaymentItem[]>([
    {
      id: "cash",
      label: "Cash",
      image: "https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f4b5.png",
      enabled: true,
      bg: "bg-emerald-50",
    },
    {
      id: "stripe",
      label: "Stripe",
      image: "https://cdn.simpleicons.org/stripe/635BFF",
      enabled: true,
      bg: "bg-violet-50",
    },
    {
      id: "moamalat",
      label: "Moamalat",
      image: "https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f3e6.png",
      enabled: false,
      bg: "bg-sky-50",
    },
    {
      id: "Lypay",
      label: "LyPay",
      image: "https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f4b3.png",
      enabled: true,
      bg: "bg-amber-50",
    },
  ]);

  const togglePayment = (id: PaymentMethod) => {
    setPayments((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, enabled: !item.enabled } : item
      )
    );
  };

  return (
    <div className="min-h-screen bg-[#f7f5f2] ">
        <div className="flex flex-wrap items-center gap-3 border-b border-zinc-200">
        <h1 className="text-lg font-semibold text-zinc-900 m-3">Payment Methods</h1>
      </div>
      
      <div className="mx-auto max-w-3xl p-6">
        
        <div className="space-y-4">
          {payments.map((item) => (
            <PaymentCard key={item.id} item={item} onToggle={togglePayment} />
          ))}
        </div>
      </div>
    </div>
  );
}
