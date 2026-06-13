import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { useGetTickets } from "../hooks/useGetTickets";
import { useUpdateTicketStatus } from "../hooks/useUpdateTicketStatus";

type TicketStatus = "pending" | "complete";

type TicketRow = {
  _id: string;
  storeId: string;
  subject: string;
  decription: string;
  email: string;
  number: string;
  status: TicketStatus;
};

type TicketsResponse = {
  data: TicketRow[];
  page: number;
  totalPages: number;
  total: number;
};

function normalizeResponse(data: any): TicketsResponse {
  return data?.msg ?? data;
}

function StatusBadge({ status }: { status: TicketStatus }) {
  const styles: Record<TicketStatus, string> = {
    pending: "bg-amber-100 text-amber-700",
    complete: "bg-emerald-100 text-emerald-700",
  };

  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium capitalize sm:text-sm ${styles[status]}`}>
      {status}
    </span>
  );
}

function TicketSidePanel({
  open,
  onClose,
  ticket,
}: {
  open: boolean;
  onClose: () => void;
  ticket: TicketRow | null;
}) {
  if (!ticket) return null;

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
                {ticket.subject}
              </h2>

              <div className="mt-3">
                <StatusBadge status={ticket.status} />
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
            <div className="text-sm text-zinc-500">Description</div>
            <div className="mt-2 whitespace-pre-wrap text-sm font-medium text-zinc-900">
              {ticket.decription}
            </div>
          </div>

          <div className="mt-6 grid gap-y-4 text-sm text-zinc-700 sm:grid-cols-[150px_1fr] sm:gap-y-5 sm:text-[15px]">
            <span className="text-zinc-500">Ticket ID</span>
            <span className="break-all font-medium text-zinc-900">{ticket._id}</span>

            <span className="text-zinc-500">Store ID</span>
            <span className="break-all font-medium text-zinc-900">{ticket.storeId}</span>

            <span className="text-zinc-500">Email</span>
            <span className="break-all font-medium text-zinc-900">{ticket.email}</span>

            <span className="text-zinc-500">Number</span>
            <span className="font-medium text-zinc-900">{ticket.number}</span>

            <span className="text-zinc-500">Status</span>
            <StatusBadge status={ticket.status} />
          </div>
        </div>
      </aside>
    </>
  );
}

function TicketsTable({
  rows,
  setRows,
}: {
  rows: TicketRow[];
  setRows: React.Dispatch<React.SetStateAction<TicketRow[]>>;
}) {
  const [open, setOpen] = useState(false);
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);

  const updateMutation = useUpdateTicketStatus();

  const selectedTicket = rows.find((row) => row._id === selectedTicketId) ?? null;

  const openTicket = (id: string) => {
    setSelectedTicketId(id);
    setOpen(true);
  };

  const markAsDone = (id: string) => {
    updateMutation.mutate(
      { _id: id },
      {
        onSuccess: (data: any) => {
          toast.success(data?.msg || "Ticket marked as done");
          setRows((prev) => prev.filter((row) => row._id !== id));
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
        <table className="w-full min-w-[950px] border-separate border-spacing-y-2 text-left">
          <thead>
            <tr className="text-sm text-zinc-500">
              <th className="pb-2 font-medium">Subject</th>
              <th className="pb-2 font-medium">Email</th>
              <th className="pb-2 font-medium">Number</th>
              <th className="pb-2 font-medium">Store ID</th>
              <th className="pb-2 font-medium">Status</th>
              <th className="pb-2 font-medium">Action</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row) => (
              <tr key={row._id} className="text-sm text-zinc-800 hover:bg-zinc-50">
                <td className="py-2 font-semibold">{row.subject}</td>
                <td className="py-2 break-all text-zinc-600">{row.email}</td>
                <td className="py-2 text-zinc-600">{row.number}</td>
                <td className="py-2 break-all text-zinc-600">{row.storeId}</td>

                <td className="py-2">
                  <StatusBadge status={row.status} />
                </td>

                <td className="py-2">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => openTicket(row._id)}
                      className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-900 transition hover:bg-zinc-50"
                    >
                      View
                    </button>

                    <button
                      type="button"
                      disabled={updateMutation.isPending}
                      onClick={() => markAsDone(row._id)}
                      className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-emerald-700 disabled:opacity-50"
                    >
                      Done
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 space-y-3 md:hidden">
        {rows.map((row) => (
          <div key={row._id} className="rounded-xl border border-zinc-200 bg-zinc-50 p-3">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <button
                  type="button"
                  onClick={() => openTicket(row._id)}
                  className="truncate text-sm font-semibold text-zinc-900"
                >
                  {row.subject}
                </button>

                <p className="mt-1 break-all text-xs text-zinc-500">
                  {row.email}
                </p>
              </div>

              <StatusBadge status={row.status} />
            </div>

            <div className="mt-3 space-y-2 text-xs text-zinc-600">
              <div>
                <div className="text-zinc-400">Number</div>
                <div className="mt-1 font-medium text-zinc-900">{row.number}</div>
              </div>

              <div>
                <div className="text-zinc-400">Store ID</div>
                <div className="mt-1 break-all text-zinc-900">{row.storeId}</div>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => openTicket(row._id)}
                className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-medium text-zinc-900"
              >
                View
              </button>

              <button
                type="button"
                disabled={updateMutation.isPending}
                onClick={() => markAsDone(row._id)}
                className="rounded-lg bg-emerald-600 px-3 py-2 text-xs font-medium text-white disabled:opacity-50"
              >
                Done
              </button>
            </div>
          </div>
        ))}
      </div>

      <TicketSidePanel
        open={open}
        onClose={() => setOpen(false)}
        ticket={selectedTicket}
      />
    </div>
  );
}

function TopTabs() {
  return (
    <div className="flex flex-col gap-3 border-b border-zinc-200 bg-[#f7f5f2] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <h1 className="text-lg font-semibold text-zinc-900">Tickets Management</h1>
    </div>
  );
}

export default function TicketsManagementPage() {
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState<TicketRow[]>([]);

  const { data, isLoading, isError, isFetching } = useGetTickets(page);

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
    return <div className="p-4">Loading tickets...</div>;
  }

  if (isError) {
    return <div className="p-4">Something went wrong</div>;
  }

  return (
    <div className="min-h-screen bg-[#f7f5f2]">
      <TopTabs />

      <div className="space-y-4 p-4">
        {isFetching && (
          <p className="text-sm text-zinc-500">Updating tickets...</p>
        )}

        <TicketsTable rows={rows} setRows={setRows} />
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