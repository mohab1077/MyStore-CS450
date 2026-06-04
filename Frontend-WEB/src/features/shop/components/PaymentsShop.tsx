import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../../../contexts/AuthProvider";
import { useGetPayments } from "../hooks/useGetPayments";
import { useUpdatePayments } from "../hooks/useUpdatePayments";

type PaymentMethod = "cash" | "stripe" | "moamalat" | "Lypay";

type PaymentItem = {
  id: PaymentMethod;
  label: string;
  image: string;
  enabled: boolean;
  bg: string;
};

const paymentOptions: PaymentItem[] = [
  {
    id: "cash",
    label: "Cash",
    image:
      "https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f4b5.png",
    enabled: false,
    bg: "bg-emerald-50",
  },
  {
    id: "stripe",
    label: "Stripe",
    image: "https://cdn.simpleicons.org/stripe/635BFF",
    enabled: false,
    bg: "bg-violet-50",
  },
  {
    id: "moamalat",
    label: "Moamalat",
    image:
      "https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f3e6.png",
    enabled: false,
    bg: "bg-sky-50",
  },
  {
    id: "Lypay",
    label: "LyPay",
    image:
      "https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f4b3.png",
    enabled: false,
    bg: "bg-amber-50",
  },
];

function PaymentCard({
  item,
  onToggle,
  isPending,
}: {
  item: PaymentItem;
  onToggle: (id: PaymentMethod) => void;
  isPending: boolean;
}) {
  return (
    <div className="flex items-center justify-between rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm transition hover:shadow-md">
      <div className="flex items-center gap-4">
        <div
          className={`flex h-16 w-16 items-center justify-center rounded-2xl ${item.bg}`}
        >
          <img
            src={item.image}
            alt={item.label}
            className="h-10 w-10 object-contain"
          />
        </div>

        <div>
          <div className="text-base font-semibold text-zinc-900">
            {item.label}
          </div>
          <div className="text-sm text-zinc-500">Payment method</div>
        </div>
      </div>

      <button
        type="button"
        disabled={isPending}
        onClick={() => onToggle(item.id)}
        className={`rounded-full px-5 py-2 text-sm font-semibold transition-all duration-150 disabled:cursor-not-allowed disabled:opacity-50 ${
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
  const { storeID } = useAuth();

  const { data, isLoading, isError, error } = useGetPayments(storeID ?? "");
  const { mutate: updatePayments, isPending } = useUpdatePayments();

  const [payments, setPayments] = useState<PaymentItem[]>(paymentOptions);

  useEffect(() => {
    const backendPayments: PaymentMethod[] = data ?? [];

    setPayments(
      paymentOptions.map((item) => ({
        ...item,
        enabled: backendPayments.includes(item.id),
      }))
    );
  }, [data]);

  const togglePayment = (id: PaymentMethod) => {
    if (!storeID) {
      toast.error("No store selected");
      return;
    }

    const updatedPayments = payments.map((item) =>
      item.id === id ? { ...item, enabled: !item.enabled } : item
    );

    const activePayments = updatedPayments
      .filter((item) => item.enabled)
      .map((item) => item.id);

    updatePayments(
      {
        storeId: storeID,
        payments: activePayments,
      },
      {
        onSuccess: (res) => {
          toast.success(res || "Payments updated successfully");
          setPayments(updatedPayments);
        },
        onError: (error: any) => {
          toast.error(error?.response?.data || "Failed to update payments");
          console.log("Update payments error:", error);
        },
      }
    );
  };

  if (!storeID) {
    return (
      <div className="min-h-screen bg-[#f7f5f2]">
        <div className="flex flex-wrap items-center gap-3 border-b border-zinc-200">
          <h1 className="m-3 text-lg font-semibold text-zinc-900">
            Payment Methods
          </h1>
        </div>

        <div className="p-6 text-sm text-zinc-600">No store selected</div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#f7f5f2]">
        <div className="flex flex-wrap items-center gap-3 border-b border-zinc-200">
          <h1 className="m-3 text-lg font-semibold text-zinc-900">
            Payment Methods
          </h1>
        </div>

        <div className="p-6 text-sm text-zinc-600">
          Loading payment methods...
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-[#f7f5f2]">
        <div className="flex flex-wrap items-center gap-3 border-b border-zinc-200">
          <h1 className="m-3 text-lg font-semibold text-zinc-900">
            Payment Methods
          </h1>
        </div>

        <div className="p-6 text-sm text-red-600">
          Error loading payment methods
          <p className="mt-1">
            {error instanceof Error ? error.message : "Unknown error"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f5f2]">
      <div className="flex flex-wrap items-center gap-3 border-b border-zinc-200">
        <h1 className="m-3 text-lg font-semibold text-zinc-900">
          Payment Methods
        </h1>
      </div>

      <div className="mx-auto max-w-3xl p-6">
        <div className="space-y-4">
          {payments.map((item) => (
            <PaymentCard
              key={item.id}
              item={item}
              onToggle={togglePayment}
              isPending={isPending}
            />
          ))}
        </div>
      </div>
    </div>
  );
}