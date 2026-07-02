import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useGetRefund } from "../../features/payments/hooks/usegetrefund";
import { useCompleteRefund } from "../../features/payments/hooks/usecompleterefund";



type RefundStatus = "needRefund" | "refunded" | "paid" | "pending" | "failed";

type RefundRow = {
  _id: string;
  amount: number;
  currency?: string;
  status: RefundStatus;
  provider?: string;
  providerRef?: string;
  orderId: {
    _id?: string;
    orderNumber: number;
    customerId: {
      _id?: string;
      email: string;
      phone: string;
    };
  };
};

type RefundResponse = {
  data: RefundRow[];
  page: number;
  totalPages: number;
  total: number;
};

function normalizeResponse(data: any): RefundResponse {
  return data?.msg ?? data;
}

function StatusBadge({ status }: { status: RefundStatus }) {
  const styles: Record<RefundStatus, string> = {
    needRefund: "bg-amber-100 text-amber-700",
    refunded: "bg-emerald-100 text-emerald-700",
    paid: "bg-blue-100 text-blue-700",
    pending: "bg-zinc-100 text-zinc-700",
    failed: "bg-rose-100 text-rose-700",
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium sm:text-sm ${styles[status]}`}
    >
      {status}
    </span>
  );
}

function formatMoney(amount: number, currency = "LYD") {
  return `${amount.toFixed(2)} ${currency}`;
}

export default function RefundManagementPage() {
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState<RefundRow[]>([]);

  const { data, isLoading, isError, isFetching } = useGetRefund(page);
  const completeRefund = useCompleteRefund();

  const normalized = normalizeResponse(data);

  useEffect(() => {
    if (normalized?.data) {
      setRows(normalized.data);
    }
  }, [data]);

  const pageInfo = {
    page: normalized?.page ?? 1,
    totalPages: normalized?.totalPages ?? 1,
    total: normalized?.total ?? 0,
  };

  const removeRow = (id: string) => {
    setRows((prev) => prev.filter((row) => row._id !== id));
  };

  const handleCompleteRefund = (id: string) => {
    completeRefund.mutate(
      { id },
      {
        onSuccess: (data: any) => {
          toast.success(data?.msg || "Refund completed successfully");
          removeRow(id);
        },
        onError: (error: any) => {
          toast.error(error?.response?.data || "Failed to complete refund");
        },
      }
    );
  };

  if (isLoading) {
    return <div className="p-4">Loading refund requests...</div>;
  }

  if (isError) {
    return <div className="p-4 text-rose-600">Something went wrong</div>;
  }

  return (
    <div className="min-h-screen bg-[#f7f5f2]">
      <div className="flex flex-col gap-3 border-b border-zinc-200 bg-[#f7f5f2] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-lg font-semibold text-zinc-900">
            Refund Management
          </h1>
        </div>
      </div>

      <div className="space-y-4 p-4">
        {isFetching && (
          <p className="text-sm text-zinc-500">Updating refund requests...</p>
        )}

        <div className="rounded-2xl border border-zinc-200 bg-white p-3 shadow-sm sm:p-4">
          {rows.length === 0 ? (
            <div className="rounded-xl bg-zinc-50 p-6 text-center text-sm font-medium text-zinc-500">
              No refund requests found
            </div>
          ) : (
            <>
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[950px] border-separate border-spacing-y-2 text-left">
                  <thead>
                    <tr className="text-sm text-zinc-500">
                      <th className="pb-2 font-medium">Payment ID</th>
                      <th className="pb-2 font-medium">Order #</th>
                      <th className="pb-2 font-medium">Customer Email</th>
                      <th className="pb-2 font-medium">Phone</th>
                      <th className="pb-2 font-medium">Amount</th>
                      <th className="pb-2 font-medium">Status</th>
                      <th className="pb-2 font-medium">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {rows.map((row) => (
                      <tr
                        key={row._id}
                        className="text-sm text-zinc-800 hover:bg-zinc-50"
                      >
                        <td className="max-w-[180px] truncate py-2 font-semibold">
                          {row._id}
                        </td>

                        <td className="py-2 text-zinc-600">
                          #{row.orderId?.orderNumber ?? "N/A"}
                        </td>

                        <td className="py-2 break-all text-zinc-600">
                          {row.orderId?.customerId?.email || "Not available"}
                        </td>

                        <td className="py-2 text-zinc-600">
                          {row.orderId?.customerId?.phone || "Not available"}
                        </td>

                        <td className="py-2 font-semibold text-zinc-900">
                          {formatMoney(row.amount, row.currency)}
                        </td>

                        <td className="py-2">
                          <StatusBadge status={row.status} />
                        </td>

                        <td className="py-2">
                          <button
                            type="button"
                            disabled={completeRefund.isPending}
                            onClick={() => handleCompleteRefund(row._id)}
                            className="rounded-lg bg-black px-3 py-1.5 text-xs font-medium text-white transition hover:bg-zinc-800 disabled:opacity-50"
                          >
                            {completeRefund.isPending
                              ? "Completing..."
                              : "Complete Refund"}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="space-y-3 md:hidden">
                {rows.map((row) => (
                  <div
                    key={row._id}
                    className="rounded-xl border border-zinc-200 bg-zinc-50 p-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-zinc-900">
                          Order #{row.orderId?.orderNumber ?? "N/A"}
                        </p>
                        <p className="mt-1 truncate text-xs text-zinc-500">
                          {row.orderId?.customerId?.email || "Not available"}
                        </p>
                      </div>

                      <StatusBadge status={row.status} />
                    </div>

                    <div className="mt-3 space-y-2 text-xs text-zinc-600">
                      <div>
                        <div className="text-zinc-400">Phone</div>
                        <div className="mt-1 font-medium text-zinc-900">
                          {row.orderId?.customerId?.phone || "Not available"}
                        </div>
                      </div>

                      <div>
                        <div className="text-zinc-400">Amount</div>
                        <div className="mt-1 font-medium text-zinc-900">
                          {formatMoney(row.amount, row.currency)}
                        </div>
                      </div>

                      <div>
                        <div className="text-zinc-400">Payment ID</div>
                        <div className="mt-1 break-all text-zinc-900">
                          {row._id}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={completeRefund.isPending}
                      onClick={() => handleCompleteRefund(row._id)}
                      className="mt-3 w-full rounded-lg bg-black px-3 py-2 text-xs font-medium text-white disabled:opacity-50"
                    >
                      {completeRefund.isPending
                        ? "Completing..."
                        : "Complete Refund"}
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="mt-1 flex flex-col gap-4 border-t border-zinc-100 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center justify-center gap-8 text-zinc-400 sm:flex-1">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((old) => old - 1)}
              className="rounded-md text-3xl transition-all duration-150 hover:scale-110 hover:text-zinc-900 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
            >
              ‹
            </button>

            <span className="text-sm text-zinc-700">
              Page {pageInfo.page} of {pageInfo.totalPages}
            </span>

            <button
              type="button"
              disabled={pageInfo.page >= pageInfo.totalPages}
              onClick={() => setPage((old) => old + 1)}
              className="rounded-md text-3xl transition-all duration-150 hover:scale-110 hover:text-zinc-900 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}