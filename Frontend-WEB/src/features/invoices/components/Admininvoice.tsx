import { useEffect, useState } from "react";

import { useGetAdminInvoices } from "../hooks/useGetAdminInvoices";
import { useSearchLimitInvoices } from "../hooks/useSearchLimitInvoices";
import { useSearchTotalInvoices } from "../hooks/useSearchTotalInvoices";

type InvoiceRow = {
  _id: string;
  invoiceNumber: string;
  amountPaid: number;
  date: string;
};

type InvoicesResponse = {
  data: InvoiceRow[];
  page: number;
  totalPages: number;
  total: number;
};

function normalizeResponse(data: any): InvoicesResponse {
  return data?.msg ?? data;
}

function formatDate(value: string) {
  if (!value) return "-";
  return new Date(value).toLocaleDateString();
}

function SearchAndFilters({
  search,
  onSearchChange,
  onSubmitSearch,
  suggestions,
  showSuggestions,
  onSelectSuggestion,
}: {
  search: string;
  onSearchChange: (value: string) => void;
  onSubmitSearch: () => void;
  suggestions: InvoiceRow[];
  showSuggestions: boolean;
  onSelectSuggestion: (invoice: InvoiceRow) => void;
}) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative flex h-10 w-full items-center gap-2 rounded-lg border border-zinc-300 bg-white px-3 text-zinc-500 sm:w-[300px]">
          <span className="text-sm">⌕</span>

          <input
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") onSubmitSearch();
            }}
            placeholder="Search invoice..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-zinc-400"
          />

          {showSuggestions && (
            <div className="absolute left-0 right-0 top-11 z-50 max-h-72 overflow-y-auto rounded-xl border border-zinc-200 bg-white p-2 shadow-xl">
              {suggestions.map((item) => (
                <button
                  key={item._id}
                  type="button"
                  onClick={() => onSelectSuggestion(item)}
                  className="flex w-full items-center justify-between gap-3 rounded-lg px-2 py-2 text-left hover:bg-zinc-100"
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-zinc-900">
                      {item.invoiceNumber}
                    </div>
                    <div className="truncate text-xs text-zinc-500">
                      {formatDate(item.date)}
                    </div>
                  </div>

                  <div className="shrink-0 text-sm font-semibold text-zinc-900">
                    ${item.amountPaid}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onSubmitSearch}
          className="h-10 rounded-lg bg-zinc-900 px-4 text-sm font-medium text-white transition hover:bg-zinc-800"
        >
          Search
        </button>
      </div>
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
                {invoice.invoiceNumber}
              </h2>
              <p className="mt-2 text-sm text-zinc-500">Invoice details</p>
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
            <div className="text-sm text-zinc-500">Amount paid</div>
            <div className="mt-2 text-3xl font-extrabold text-zinc-900">
              {invoice.amountPaid} LYD
            </div>
          </div>

          <div className="mt-6 grid gap-y-4 text-sm text-zinc-700 sm:grid-cols-[150px_1fr] sm:gap-y-5 sm:text-[15px]">
            <span className="text-zinc-500">Invoice ID</span>
            <span className="break-all font-medium text-zinc-900">{invoice._id}</span>

            <span className="text-zinc-500">Invoice number</span>
            <span className="font-medium text-zinc-900">{invoice.invoiceNumber}</span>

            <span className="text-zinc-500">Date</span>
            <span className="font-medium text-zinc-900">{formatDate(invoice.date)}</span>

            <span className="text-zinc-500">Amount paid</span>
            <span className="font-medium text-zinc-900">{invoice.amountPaid} LYD</span>
          </div>
        </div>
      </aside>
    </>
  );
}
function InvoicesTable({ rows }: { rows: InvoiceRow[] }) {
  const [open, setOpen] = useState(false);
  const [selectedInvoiceId, setSelectedInvoiceId] = useState<string | null>(null);

  const selectedInvoice =
    rows.find((row) => row._id === selectedInvoiceId) ?? null;

  const openInvoice = (id: string) => {
    setSelectedInvoiceId(id);
    setOpen(true);
  };

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-3 shadow-sm sm:p-4">
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[760px] border-separate border-spacing-y-2 text-left">
          <thead>
            <tr className="text-sm text-zinc-500">
              <th className="pb-2 font-medium">Invoice Number</th>
              <th className="pb-2 font-medium">Amount Paid</th>
              <th className="pb-2 font-medium">Date</th>
              <th className="pb-2 font-medium">Action</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row) => (
              <tr key={row._id} className="text-sm text-zinc-800 hover:bg-zinc-50">
                <td className="py-2 font-semibold">{row.invoiceNumber}</td>
                <td className="py-2">{row.amountPaid} LYD</td>
                <td className="py-2 text-zinc-600">{formatDate(row.date)}</td>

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
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 space-y-3 md:hidden">
        {rows.map((row) => (
          <div
            key={row._id}
            className="rounded-xl border border-zinc-200 bg-zinc-50 p-3"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <button
                  type="button"
                  onClick={() => openInvoice(row._id)}
                  className="truncate text-sm font-semibold text-zinc-900"
                >
                  {row.invoiceNumber}
                </button>

                <p className="mt-1 text-xs text-zinc-500">
                  {formatDate(row.date)}
                </p>
              </div>

              <div className="shrink-0 rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                {row.amountPaid} LYD
              </div>
            </div>

            <div className="mt-3 space-y-2 text-xs text-zinc-600">
              <div>
                <div className="text-zinc-400">Invoice ID</div>
                <div className="mt-1 break-all text-zinc-900">{row._id}</div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => openInvoice(row._id)}
              className="mt-3 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-medium text-zinc-900"
            >
              View details
            </button>
          </div>
        ))}
      </div>

      <InvoiceSidePanel
        open={open}
        onClose={() => setOpen(false)}
        invoice={selectedInvoice}
      />
    </div>
  );
}
function TopTabs() {
  return (
    <div className="flex flex-col gap-3 border-b border-zinc-200 bg-[#f7f5f2] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <h1 className="text-lg font-semibold text-zinc-900">Invoice Management</h1>
    </div>
  );
}

export default function AdminInvoicesPage() {
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState<InvoiceRow[]>([]);

  const [search, setSearch] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");

  const cleanSearch = search.trim();
  const cleanSubmittedSearch = submittedSearch.trim();

  const allInvoicesQuery = useGetAdminInvoices(page);

  // suggestions فقط
  const searchSuggestionsQuery = useSearchLimitInvoices(cleanSearch);

  // الجدول لا يتغير إلا بعد Search
  const searchTotalQuery = useSearchTotalInvoices(cleanSubmittedSearch, page);

  const isSearchMode = cleanSubmittedSearch.length > 0;

  const activeData = isSearchMode ? searchTotalQuery.data : allInvoicesQuery.data;
  const normalized = normalizeResponse(activeData);

  const suggestionsData = normalizeResponse(searchSuggestionsQuery.data);
  const suggestions: InvoiceRow[] = Array.isArray(suggestionsData)
    ? suggestionsData
    : suggestionsData?.data ?? [];

  useEffect(() => {
    if (normalized?.data) {
      setRows(normalized.data);
    }
  }, [activeData]);

  const handleSubmitSearch = () => {
    setPage(1);
    setSubmittedSearch(cleanSearch);
  };

  const handleSelectSuggestion = (invoice: InvoiceRow) => {
    setSearch(invoice.invoiceNumber);
    setSubmittedSearch(invoice.invoiceNumber);
    setPage(1);
  };

  const pageInfo = {
    page: normalized?.page ?? 1,
    totalPages: normalized?.totalPages ?? 1,
    total: normalized?.total ?? 0,
  };

  const isLoading = isSearchMode
    ? searchTotalQuery.isLoading
    : allInvoicesQuery.isLoading;

  const isError = isSearchMode
    ? searchTotalQuery.isError
    : allInvoicesQuery.isError;

  const isFetching = isSearchMode
    ? searchTotalQuery.isFetching
    : allInvoicesQuery.isFetching;

  if (isLoading) {
    return <div className="p-4">Loading invoices...</div>;
  }

  if (isError) {
    return <div className="p-4">Something went wrong</div>;
  }

  return (
    <div className="min-h-screen bg-[#f7f5f2]">
      <TopTabs />

      <div className="space-y-4 p-4">
        <SearchAndFilters
          search={search}
          onSearchChange={setSearch}
          onSubmitSearch={handleSubmitSearch}
          suggestions={suggestions}
          showSuggestions={!!cleanSearch && suggestions.length > 0}
          onSelectSuggestion={handleSelectSuggestion}
        />

        {isFetching && (
          <p className="text-sm text-zinc-500">Updating invoices...</p>
        )}

        <InvoicesTable rows={rows} />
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