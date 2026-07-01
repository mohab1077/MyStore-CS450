import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { useShowBankRequests } from "../hooks/useShowBankRequests";
import { useAcceptBank } from "../hooks/useAcceptBank";
import { useRejectBank } from "../hooks/useRejectBank";

type BankStatus = "approved" | "pending" | "rejected";

type BankRow = {
  _id: string;
  shopId: {
    _id: string;
    userId: {
      _id: string;
      email: string;
    };
    ShopName: string;
    shopNumber: string;
  };
  iban: string;
  bankName: string;
  name: string;
  status: BankStatus;
  createdAt: string;
  updatedAt: string;
};

type BanksResponse = {
  data: BankRow[];
  page: number;
  totalPages: number;
  total: number;
};

function normalizeResponse(data: any): BanksResponse {
  return data?.msg ?? data;
}

function StatusBadge({ status }: { status: BankStatus }) {
  const styles: Record<BankStatus, string> = {
    approved: "bg-emerald-100 text-emerald-700",
    pending: "bg-amber-100 text-amber-700",
    rejected: "bg-rose-100 text-rose-700",
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium capitalize sm:text-sm ${styles[status]}`}
    >
      {status}
    </span>
  );
}

function BankSidePanel({
  open,
  onClose,
  bank,
}: {
  open: boolean;
  onClose: () => void;
  bank: BankRow | null;
}) {
  if (!bank) return null;

  return (
    <>
      {open && (
        <button
          type="button"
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
                {bank.shopId?.ShopName || "Unknown Shop"}
              </h2>

              <p className="mt-1 text-sm text-zinc-500">
                {bank.shopId?.userId?.email || "No email"}
              </p>

              <div className="mt-3">
                <StatusBadge status={bank.status} />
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

          <div className="rounded-2xl border border-zinc-200 bg-white p-5">
            <div className="text-sm text-zinc-500">Bank name</div>
            <div className="mt-2 text-3xl font-extrabold text-zinc-900">
              {bank.bankName}
            </div>
          </div>

          <div className="mt-6 grid gap-y-4 text-sm text-zinc-700 sm:grid-cols-[150px_1fr] sm:gap-y-5 sm:text-[15px]">
            <span className="text-zinc-500">Request ID</span>
            <span className="break-all font-medium text-zinc-900">{bank._id}</span>

            <span className="text-zinc-500">Shop name</span>
            <span className="font-medium text-zinc-900">
              {bank.shopId?.ShopName || "Not available"}
            </span>

            <span className="text-zinc-500">Shop phone</span>
            <span className="font-medium text-zinc-900">
              {bank.shopId?.shopNumber || "Not available"}
            </span>

            <span className="text-zinc-500">Trader email</span>
            <span className="break-all font-medium text-zinc-900">
              {bank.shopId?.userId?.email || "Not available"}
            </span>

            <span className="text-zinc-500">Owner name</span>
            <span className="font-medium text-zinc-900">{bank.name}</span>

            <span className="text-zinc-500">Bank name</span>
            <span className="font-medium text-zinc-900">{bank.bankName}</span>

            <span className="text-zinc-500">IBAN</span>
            <span className="break-all font-medium text-zinc-900">{bank.iban}</span>

            <span className="text-zinc-500">Status</span>
            <StatusBadge status={bank.status} />
          </div>
        </div>
      </aside>
    </>
  );
}

function BanksTable({
  rows,
  setRows,
}: {
  rows: BankRow[];
  setRows: React.Dispatch<React.SetStateAction<BankRow[]>>;
}) {
  const [open, setOpen] = useState(false);
  const [selectedBankId, setSelectedBankId] = useState<string | null>(null);

  const acceptMutation = useAcceptBank();
  const rejectMutation = useRejectBank();

  const selectedBank = rows.find((row) => row._id === selectedBankId) ?? null;

  const openBank = (id: string) => {
    setSelectedBankId(id);
    setOpen(true);
  };

  const removeRow = (id: string) => {
    setRows((prev) => prev.filter((row) => row._id !== id));
  };

  const handleAccept = (id: string) => {
    acceptMutation.mutate(
      { _id: id },
      {
        onSuccess: (data: any) => {
          toast.success(data?.msg || "Bank request approved");
          removeRow(id);
        },
        onError: (error: any) => {
          toast.error(error?.response?.data || "Something went wrong");
        },
      }
    );
  };

  const handleReject = (id: string) => {
    rejectMutation.mutate(
      { _id: id },
      {
        onSuccess: (data: any) => {
          toast.success(data?.msg || "Bank request rejected");
          removeRow(id);
        },
        onError: (error: any) => {
          toast.error(error?.response?.data || "Something went wrong");
        },
      }
    );
  };

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-3 shadow-sm sm:p-4">
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[1050px] border-separate border-spacing-y-2 text-left">
          <thead>
            <tr className="text-sm text-zinc-500">
              <th className="pb-2 font-medium">Shop Name</th>
              <th className="pb-2 font-medium">Shop Phone</th>
              <th className="pb-2 font-medium">Trader Email</th>
              <th className="pb-2 font-medium">Owner Name</th>
              <th className="pb-2 font-medium">Bank Name</th>
              <th className="pb-2 font-medium">IBAN</th>
              <th className="pb-2 font-medium">Status</th>
              <th className="pb-2 font-medium">Action</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row) => (
              <tr key={row._id} className="text-sm text-zinc-800 hover:bg-zinc-50">
                <td className="py-2 font-semibold">
                  {row.shopId?.ShopName || "Not available"}
                </td>

                <td className="py-2 text-zinc-600">
                  {row.shopId?.shopNumber || "Not available"}
                </td>

                <td className="py-2 break-all text-zinc-600">
                  {row.shopId?.userId?.email || "Not available"}
                </td>

                <td className="py-2 text-zinc-600">{row.name}</td>

                <td className="py-2 text-zinc-600">{row.bankName}</td>

                <td className="py-2 break-all text-zinc-600">{row.iban}</td>

                <td className="py-2">
                  <StatusBadge status={row.status} />
                </td>

                <td className="py-2">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => openBank(row._id)}
                      className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-900 transition hover:bg-zinc-50"
                    >
                      View
                    </button>

                    <button
                      type="button"
                      disabled={acceptMutation.isPending || rejectMutation.isPending}
                      onClick={() => handleAccept(row._id)}
                      className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-emerald-700 disabled:opacity-50"
                    >
                      Accept
                    </button>

                    <button
                      type="button"
                      disabled={acceptMutation.isPending || rejectMutation.isPending}
                      onClick={() => handleReject(row._id)}
                      className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-rose-700 disabled:opacity-50"
                    >
                      Reject
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 md:hidden">
        {rows.map((row) => (
          <div key={row._id} className="rounded-xl border border-zinc-200 bg-zinc-50 p-3">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <button
                  type="button"
                  onClick={() => openBank(row._id)}
                  className="truncate text-sm font-semibold text-zinc-900"
                >
                  {row.shopId?.ShopName || "Unknown Shop"}
                </button>

                <p className="mt-1 truncate text-xs text-zinc-500">
                  {row.shopId?.userId?.email || "No email"}
                </p>
              </div>

              <StatusBadge status={row.status} />
            </div>

            <div className="mt-3 space-y-2 text-xs text-zinc-600">
              <div>
                <div className="text-zinc-400">Shop Phone</div>
                <div className="mt-1 font-medium text-zinc-900">
                  {row.shopId?.shopNumber || "Not available"}
                </div>
              </div>

              <div>
                <div className="text-zinc-400">Owner Name</div>
                <div className="mt-1 font-medium text-zinc-900">{row.name}</div>
              </div>

              <div>
                <div className="text-zinc-400">Bank Name</div>
                <div className="mt-1 font-medium text-zinc-900">{row.bankName}</div>
              </div>

              <div>
                <div className="text-zinc-400">IBAN</div>
                <div className="mt-1 break-all font-medium text-zinc-900">
                  {row.iban}
                </div>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => openBank(row._id)}
                className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-medium text-zinc-900"
              >
                View
              </button>

              <button
                type="button"
                disabled={acceptMutation.isPending || rejectMutation.isPending}
                onClick={() => handleAccept(row._id)}
                className="rounded-lg bg-emerald-600 px-3 py-2 text-xs font-medium text-white disabled:opacity-50"
              >
                Accept
              </button>

              <button
                type="button"
                disabled={acceptMutation.isPending || rejectMutation.isPending}
                onClick={() => handleReject(row._id)}
                className="rounded-lg bg-rose-600 px-3 py-2 text-xs font-medium text-white disabled:opacity-50"
              >
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>

      <BankSidePanel open={open} onClose={() => setOpen(false)} bank={selectedBank} />
    </div>
  );
}

function TopTabs() {
  return (
    <div className="flex flex-col gap-3 border-b border-zinc-200 bg-[#f7f5f2] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <h1 className="text-lg font-semibold text-zinc-900">Banks Management</h1>
    </div>
  );
}

export default function BanksManagementPage() {
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState<BankRow[]>([]);

  const { data, isLoading, isError, isFetching } = useShowBankRequests(page);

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

  if (isLoading) {
    return <div className="p-4">Loading bank requests...</div>;
  }

  if (isError) {
    return <div className="p-4">Something went wrong</div>;
  }

  return (
    <div className="min-h-screen bg-[#f7f5f2]">
      <TopTabs />

      <div className="space-y-4 p-4">
        {isFetching && (
          <p className="text-sm text-zinc-500">Updating bank requests...</p>
        )}

        <BanksTable rows={rows} setRows={setRows} />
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
  );
}