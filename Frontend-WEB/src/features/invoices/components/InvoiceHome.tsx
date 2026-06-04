import { useMemo, useState } from "react";
import { useAuth } from "../../../contexts/AuthProvider";
import { useGetTraderInvoices } from "../hooks/useGetTraderInvoices";

type InvoiceRow = {
  _id: string;
  invoiceNumber: string;
  amountPaid: number;
  date: string;
};

type BalanceSummary = {
  availableBalance: number;
  pendingBalance: number;
  totalInvoices: number;
};

type PageInfo = {
  page: number;
  totalPages: number;
  totalItems?: number;
};

function TopTabs() {
  return (
    <div className="flex flex-col gap-3 border-b border-zinc-200 bg-[#f7f5f2] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-lg font-semibold text-zinc-900">
          Invoices & Balance
        </h1>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-medium text-zinc-900 shadow-sm transition-all duration-150 hover:bg-zinc-50 hover:border-zinc-400 hover:shadow active:scale-[0.96] active:bg-zinc-100"
        >
          Export invoices
        </button>
      </div>
    </div>
  );
}

function StatPill({
  balance,
  invoices,
}: {
  balance: BalanceSummary;
  invoices: InvoiceRow[];
}) {
  return (
    <div className="rounded-lg border border-zinc-200 bg-white px-4 py-3">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-6 text-sm text-zinc-600">
          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-zinc-900">
              ${balance.availableBalance.toFixed(2)}
            </span>
            <span>Available balance</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-zinc-900">
              ${balance.pendingBalance.toFixed(2)}
            </span>
            <span>Pending balance</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-zinc-900">
              {balance.totalInvoices}
            </span>
            <span>Total invoices</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-zinc-900">
              $
              {invoices
                .reduce((sum, item) => sum + item.amountPaid, 0)
                .toFixed(2)}
            </span>
            <span>Total paid in this page</span>
          </div>
        </div>

        <div className="text-sm text-zinc-600">
          💰 Review paid invoices and current trader balance
        </div>
      </div>
    </div>
  );
}

function SearchAndFilters({
  search,
  onSearchChange,
}: {
  search: string;
  onSearchChange: (value: string) => void;
}) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="flex h-10 w-full items-center gap-2 rounded-lg border border-zinc-300 bg-white px-3 text-zinc-500 sm:w-[260px]">
          <span className="text-sm">⌕</span>
          <input
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search invoice..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-zinc-400"
          />
        </div>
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

function InvoiceSidePanel({
  open,
  onClose,
  invoice,
}: {
  open: boolean;
  onClose: () => void;
  invoice: InvoiceRow | null;
}) {
  if (!invoice) return null;

  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Close invoice panel overlay"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/20"
        />
      )}

      <aside
        className={`fixed right-0 top-0 z-50 h-screen w-full max-w-[520px] border-l border-zinc-200 bg-[#f7f5f2] shadow-2xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-full flex-col overflow-y-auto p-4 sm:p-6">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h2 className="truncate text-2xl font-extrabold tracking-tight text-zinc-900 sm:text-[32px]">
                {invoice.invoiceNumber}
              </h2>
              <div className="mt-3 inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                Paid invoice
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

          <div className="grid gap-y-4 text-sm text-zinc-700 sm:grid-cols-[140px_1fr] sm:gap-y-5 sm:text-[15px]">
            <span className="text-zinc-500">Invoice number</span>
            <span className="font-medium text-zinc-900">
              {invoice.invoiceNumber}
            </span>

            <span className="text-zinc-500">Amount paid</span>
            <span className="font-medium text-zinc-900">
              ${invoice.amountPaid.toFixed(2)}
            </span>

            <span className="text-zinc-500">Date</span>
            <span className="font-medium text-zinc-900">{invoice.date}</span>
          </div>

          <div className="mt-8 rounded-2xl border border-zinc-200 bg-white p-4">
            <div className="text-sm text-zinc-500">Summary</div>
            <div className="mt-2 text-base text-zinc-800">
              This invoice has been successfully paid and added to your trader
              balance records.
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

function InvoicesTable({
  invoices,
  page,
  pageInfo,
  onPageChange,
}: {
  invoices: InvoiceRow[];
  page: number;
  pageInfo?: PageInfo;
  onPageChange: (page: number) => void;
}) {
  const [open, setOpen] = useState(false);
  const [selectedInvoiceId, setSelectedInvoiceId] = useState<string | null>(
    null
  );
  const [search, setSearch] = useState("");

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();

    return invoices.filter((row) => {
      return (
        q.length === 0 || row.invoiceNumber.toLowerCase().includes(q)
      );
    });
  }, [invoices, search]);

  const selectedInvoice =
    invoices.find((row) => row._id === selectedInvoiceId) ?? null;

  const totalPages = pageInfo?.totalPages ?? 1;
  const currentPage = pageInfo?.page ?? page;
  const totalItems = pageInfo?.totalItems ?? filteredRows.length;

  const openInvoice = (_id: string) => {
    setSelectedInvoiceId(_id);
    setOpen(true);
  };

  return (
    <>
      <div className="rounded-2xl border border-zinc-200 bg-white p-3 shadow-sm sm:p-4">
        <SearchAndFilters search={search} onSearchChange={setSearch} />

        <div className="mt-5 hidden overflow-x-auto md:block">
          <table className="w-full min-w-[760px] border-separate border-spacing-y-2 text-left">
            <thead>
              <tr className="text-sm text-zinc-500">
                <th className="pb-2 font-medium">Invoice Number</th>
                <th className="pb-2 font-medium">Amount Paid</th>
                <th className="pb-2 font-medium">Date</th>
                <th className="pb-2 font-medium">Status</th>
                <th className="pb-2 font-medium">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredRows.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="py-6 text-center text-sm text-zinc-500"
                  >
                    No invoices found
                  </td>
                </tr>
              ) : (
                filteredRows.map((row) => (
                  <tr
                    key={row._id}
                    className="text-sm text-zinc-800 hover:bg-zinc-50"
                  >
                    <td className="py-2 font-semibold">
                      {row.invoiceNumber}
                    </td>
                    <td className="py-2">${row.amountPaid.toFixed(2)}</td>
                    <td className="py-2">{row.date}</td>
                    <td className="py-2">
                      <span className="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                        paid
                      </span>
                    </td>
                    <td className="py-2">
                      <button
                        type="button"
                        onClick={() => openInvoice(row._id)}
                        className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-900 transition hover:bg-zinc-50"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-4 space-y-3 md:hidden">
          {filteredRows.length === 0 ? (
            <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-center text-sm text-zinc-500">
              No invoices found
            </div>
          ) : (
            filteredRows.map((row) => (
              <div
                key={row._id}
                className="rounded-xl border border-zinc-200 bg-zinc-50 p-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <button
                      type="button"
                      onClick={() => openInvoice(row._id)}
                      className="truncate text-left text-sm font-semibold text-zinc-900"
                    >
                      {row.invoiceNumber}
                    </button>
                    <p className="mt-1 text-xs text-zinc-500">{row.date}</p>
                  </div>

                  <span className="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                    paid
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs text-zinc-500">Amount</span>
                  <span className="text-sm font-semibold text-zinc-900">
                    ${row.amountPaid.toFixed(2)}
                  </span>
                </div>

                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => openInvoice(row._id)}
                    className="flex-1 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-medium text-zinc-900"
                  >
                    View details
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="mt-2 flex flex-col gap-4 border-t border-zinc-100 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center justify-center gap-8 text-zinc-400 sm:flex-1">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => onPageChange(Math.max(1, currentPage - 1))}
            className="rounded-md text-3xl transition-all duration-150 hover:scale-110 hover:text-zinc-900 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
          >
            ‹
          </button>

          <span className="text-sm text-zinc-700">
            Page {currentPage} of {totalPages} — Total {totalItems}
          </span>

          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
            className="rounded-md text-3xl transition-all duration-150 hover:scale-110 hover:text-zinc-900 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
          >
            ›
          </button>
        </div>
      </div>

      <InvoiceSidePanel
        open={open}
        onClose={() => setOpen(false)}
        invoice={selectedInvoice}
      />
    </>
  );
}

export default function InvoiceBalancePage() {
  const { storeID } = useAuth();
  const [page, setPage] = useState(1);

  const { data, isLoading, isError, error, isFetching } =
    useGetTraderInvoices(storeID ?? "", page);

  const invoices: InvoiceRow[] = data?.data ?? [];

  const pageInfo: PageInfo | undefined = data?.pageInfo;

  const balance: BalanceSummary = {
    availableBalance: data?.msg?.balance?.availableBalance ?? 0,
    pendingBalance: data?.msg?.balance?.pendingBalance ?? 0,
    totalInvoices:
      data?.msg?.balance?.totalInvoices ??
      data?.msg?.pageInfo?.totalItems ??
      invoices.length,
  };

  if (!storeID) {
    return (
      <div className="min-h-screen bg-[#f7f5f2]">
        <TopTabs />
        <div className="p-4 text-sm text-zinc-600">No store selected</div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#f7f5f2]">
        <TopTabs />
        <div className="p-4 text-sm text-zinc-600">Loading invoices...</div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-[#f7f5f2]">
        <TopTabs />
        <div className="p-4 text-sm text-red-600">
          Error loading invoices
          <p className="mt-1">
            {error instanceof Error ? error.message : "Unknown error"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f5f2]">
      <TopTabs />

      <div className="space-y-4 p-4">
        {isFetching && (
          <div className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm text-zinc-500">
            Updating invoices...
          </div>
        )}

        <StatPill balance={balance} invoices={invoices} />

        <InvoicesTable
          invoices={invoices}
          page={page}
          pageInfo={pageInfo}
          onPageChange={setPage}
        />
      </div>
    </div>
  );
}