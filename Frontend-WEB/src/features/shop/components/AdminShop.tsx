import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import toast from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { useGetAllShops } from "../hooks/useGetAllShops";
import { useSearchShops } from "../hooks/useSearchShops";
import { useSearchAllShops } from "../hooks/useSearchAllShops";
import { updateShopStatus } from "../api/updateShopStatus";
import { shopKeys } from "../api/shopKeys";

type ShopStatus = "active" | "banned";

type ShopRow = {
  _id: string;
  ShopName: string;
  websiteId: string;
  shopNumber: string;
  Status: ShopStatus;
  logo?: string;
};

type ShopsResponse = {
  data: ShopRow[];
  page: number;
  totalPages: number;
  total: number;
};

function normalizeResponse(data: any): ShopsResponse {
  return data?.msg ?? data;
}

function StatusBadge({ status }: { status: ShopStatus }) {
  const styles: Record<ShopStatus, string> = {
    active: "bg-emerald-100 text-emerald-700",
    banned: "bg-rose-100 text-rose-700",
  };

  return (
    <span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium capitalize sm:text-sm ${styles[status]}`}>
      {status}
    </span>
  );
}

function useUpdateShopStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateShopStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: shopKeys.all });
    },
  });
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
  suggestions: ShopRow[];
  showSuggestions: boolean;
  onSelectSuggestion: (shop: ShopRow) => void;
}) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative flex h-10 w-full items-center gap-2 rounded-lg border border-zinc-300 bg-white px-3 text-zinc-500 sm:w-[280px]">
          <span className="text-sm">⌕</span>

          <input
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") onSubmitSearch();
            }}
            placeholder="Search shop..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-zinc-400"
          />

          {showSuggestions && (
            <div className="absolute left-0 right-0 top-11 z-50 max-h-72 overflow-y-auto rounded-xl border border-zinc-200 bg-white p-2 shadow-xl">
              {suggestions.map((item) => (
                <button
                  key={item._id}
                  type="button"
                  onClick={() => onSelectSuggestion(item)}
                  className="flex w-full items-center gap-3 rounded-lg px-2 py-2 text-left hover:bg-zinc-100"
                >
                  <img
                    src={item.logo || "https://placehold.co/200x200?text=No+Logo"}
                    alt={item.ShopName}
                    className="h-9 w-9 rounded-lg border border-zinc-200 object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold text-zinc-900">
                      {item.ShopName}
                    </div>
                    <div className="truncate text-xs text-zinc-500">
                      {item.websiteId}
                    </div>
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

function ShopSidePanel({
  open,
  onClose,
  shop,
}: {
  open: boolean;
  onClose: () => void;
  shop: ShopRow | null;
}) {
  if (!shop) return null;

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
                {shop.ShopName}
              </h2>

              <div className="mt-3">
                <StatusBadge status={shop.Status} />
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

          <img
            src={shop.logo || "https://placehold.co/300x180?text=No+Logo"}
            alt={shop.ShopName}
            className="mb-6 h-44 w-full rounded-2xl border border-zinc-200 bg-white object-cover"
          />

          <div className="grid gap-y-4 text-sm text-zinc-700 sm:grid-cols-[150px_1fr] sm:gap-y-5 sm:text-[15px]">
            <span className="text-zinc-500">Shop ID</span>
            <span className="break-all font-medium text-zinc-900">{shop._id}</span>

            <span className="text-zinc-500">Shop name</span>
            <span className="font-medium text-zinc-900">{shop.ShopName}</span>

            <span className="text-zinc-500">Website ID</span>
            <span className="break-all font-medium text-zinc-900">{shop.websiteId}</span>

            <span className="text-zinc-500">Shop number</span>
            <span className="font-medium text-zinc-900">{shop.shopNumber}</span>

            <span className="text-zinc-500">Status</span>
            <StatusBadge status={shop.Status} />
          </div>
        </div>
      </aside>
    </>
  );
}

function ShopsTable({
  rows,
  setRows,
}: {
  rows: ShopRow[];
  setRows: Dispatch<SetStateAction<ShopRow[]>>;
}) {
  const [open, setOpen] = useState(false);
  const [selectedShopId, setSelectedShopId] = useState<string | null>(null);

  const { mutate } = useUpdateShopStatus();

  const selectedShop = rows.find((row) => row._id === selectedShopId) ?? null;

  const openShop = (id: string) => {
    setSelectedShopId(id);
    setOpen(true);
  };

  const updateStatus = (id: string, Status: ShopStatus) => {
    mutate(
      { _id: id, Status },
      {
        onSuccess: (data: any) => {
          toast.success(data?.msg || "Shop status updated");

          setRows((prev) =>
            prev.map((row) => (row._id === id ? { ...row, Status } : row))
          );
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
        <table className="w-full min-w-[900px] border-separate border-spacing-y-2 text-left">
          <thead>
            <tr className="text-sm text-zinc-500">
              <th className="pb-2 font-medium">Logo</th>
              <th className="pb-2 font-medium">Shop Name</th>
              <th className="pb-2 font-medium">Website ID</th>
              <th className="pb-2 font-medium">Shop Number</th>
              <th className="pb-2 font-medium">Status</th>
              <th className="pb-2 font-medium">Action</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row) => (
              <tr key={row._id} className="text-sm text-zinc-800 hover:bg-zinc-50">
                <td className="py-2">
                  <img
                    src={row.logo || "https://placehold.co/120x120?text=Logo"}
                    alt={row.ShopName}
                    className="h-10 w-10 rounded-lg border border-zinc-200 object-cover"
                  />
                </td>

                <td className="py-2 font-semibold">{row.ShopName}</td>
                <td className="py-2 text-zinc-600">{row.websiteId}</td>
                <td className="py-2 text-zinc-600">{row.shopNumber}</td>

                <td className="py-2">
                  <StatusBadge status={row.Status} />
                </td>

                <td className="py-2">
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => openShop(row._id)}
                      className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-900 transition hover:bg-zinc-50"
                    >
                      View
                    </button>

                    <select
                      value={row.Status}
                      onChange={(e) =>
                        updateStatus(row._id, e.target.value as ShopStatus)
                      }
                      className="rounded-lg border border-zinc-300 bg-white px-2 py-1.5 text-xs outline-none"
                    >
                      <option value="active">active</option>
                      <option value="banned">banned</option>
                    </select>
                  </div>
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
              <div className="flex min-w-0 items-center gap-3">
                <img
                  src={row.logo || "https://placehold.co/120x120?text=Logo"}
                  alt={row.ShopName}
                  className="h-11 w-11 rounded-lg border border-zinc-200 object-cover"
                />

                <div className="min-w-0">
                  <button
                    type="button"
                    onClick={() => openShop(row._id)}
                    className="truncate text-sm font-semibold text-zinc-900"
                  >
                    {row.ShopName}
                  </button>

                  <p className="mt-1 truncate text-xs text-zinc-500">
                    {row.websiteId}
                  </p>
                </div>
              </div>

              <StatusBadge status={row.Status} />
            </div>

            <div className="mt-3 space-y-2 text-xs text-zinc-600">
              <div>
                <div className="text-zinc-400">Shop Number</div>
                <div className="mt-1 font-medium text-zinc-900">
                  {row.shopNumber}
                </div>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => openShop(row._id)}
                className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-medium text-zinc-900"
              >
                View
              </button>

              <select
                value={row.Status}
                onChange={(e) =>
                  updateStatus(row._id, e.target.value as ShopStatus)
                }
                className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs outline-none"
              >
                <option value="active">active</option>
                <option value="banned">banned</option>
              </select>
            </div>
          </div>
        ))}
      </div>

      <ShopSidePanel
        open={open}
        onClose={() => setOpen(false)}
        shop={selectedShop}
      />
    </div>
  );
}

function TopTabs() {
  return (
    <div className="flex flex-col gap-3 border-b border-zinc-200 bg-[#f7f5f2] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <h1 className="text-lg font-semibold text-zinc-900">Shop Management</h1>
    </div>
  );
}

export default function ShopManagementPage() {
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState<ShopRow[]>([]);

  const [search, setSearch] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");

  const cleanSearch = search.trim();
  const cleanSubmittedSearch = submittedSearch.trim();

  const allShopsQuery = useGetAllShops(page);

  // هذا للسجشن فقط
  const searchSuggestionsQuery = useSearchShops(cleanSearch);

  // هذا للجدول، وما يخدمش إلا بعد Search
  const searchAllQuery = useSearchAllShops(cleanSubmittedSearch, page);

  const isSearchMode = cleanSubmittedSearch.length > 0;

  const activeData = isSearchMode ? searchAllQuery.data : allShopsQuery.data;
  const normalized = normalizeResponse(activeData);

  const suggestionsData = normalizeResponse(searchSuggestionsQuery.data);
  const suggestions: ShopRow[] = Array.isArray(suggestionsData)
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

  const handleSelectSuggestion = (shop: ShopRow) => {
    setSearch(shop.ShopName);
    setSubmittedSearch(shop.ShopName);
    setPage(1);
  };

  const pageInfo = {
    page: normalized?.page ?? 1,
    totalPages: normalized?.totalPages ?? 1,
    total: normalized?.total ?? 0,
  };

  const isLoading = isSearchMode ? searchAllQuery.isLoading : allShopsQuery.isLoading;
  const isError = isSearchMode ? searchAllQuery.isError : allShopsQuery.isError;
  const isFetching = isSearchMode ? searchAllQuery.isFetching : allShopsQuery.isFetching;

  if (isLoading) {
    return <div className="p-4">Loading shops...</div>;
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
          <p className="text-sm text-zinc-500">Updating shops...</p>
        )}

        <ShopsTable rows={rows} setRows={setRows} />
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