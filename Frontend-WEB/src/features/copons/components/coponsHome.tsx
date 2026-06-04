import { useMemo, useState } from "react";
import CoponFormModal from "./CreateCopon";
import { useAuth } from "../../../contexts/AuthProvider";
import { useShowCopons } from "../hooks/useShowCopons";
import { useDeleteCopon } from "../hooks/useDeleteCopon";
import toast from "react-hot-toast";

type CouponRow = {
  _id: string;
  Code: string;
  value: number;
  daysOfTheCopon: number;
  expiresAt: string;
};

type PageInfo = {
  page: number;
  totalPages: number;
  totalItems: number;
};

function TopTabs() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col gap-3 border-b border-zinc-200 bg-[#f7f5f2] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-lg font-semibold text-zinc-900">
          Coupons Management
        </h1>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => setOpen(true)}
          type="button"
          className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm font-medium text-zinc-900 shadow-sm transition-all duration-150 hover:bg-zinc-50 hover:border-zinc-400 hover:shadow active:scale-[0.96] active:bg-zinc-100"
        >
          + Create Coupon
        </button>
      </div>

      {open && <CoponFormModal open={open} setOpen={setOpen} />}
    </div>
  );
}

function StatPill({
  coupons,
  totalCoupons,
}: {
  coupons: CouponRow[];
  totalCoupons: number;
}) {
  const totalValue = coupons.reduce((sum, item) => sum + item.value, 0);

  const expiringSoon = coupons.filter((item) => {
    const expiresTime = new Date(item.expiresAt).getTime();

    if (Number.isNaN(expiresTime)) {
      return false;
    }

    return expiresTime < Date.now() + 7 * 24 * 60 * 60 * 1000;
  }).length;

  return (
    <div className="rounded-lg border border-zinc-200 bg-white px-4 py-3">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-6 text-sm text-zinc-600">
          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-zinc-900">
              {totalCoupons}
            </span>
            <span>Total coupons</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-zinc-900">
              {totalValue}%
            </span>
            <span>Total discount value in this page</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-lg font-semibold text-zinc-900">
              {expiringSoon}
            </span>
            <span>Expiring soon in this page</span>
          </div>
        </div>

        <div className="text-sm text-zinc-600">
          🏷️ Create and manage your store coupons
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
            placeholder="Search coupon code..."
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

function CouponSidePanel({
  open,
  onClose,
  coupon,
}: {
  open: boolean;
  onClose: () => void;
  coupon: CouponRow | null;
}) {
  if (!coupon) return null;

  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Close coupon panel overlay"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/20"
        />
      )}

      <aside
        className={`fixed right-0 top-0 z-50 h-screen w-full max-w-[520px] border-l border-zinc-200 bg-[#f7f5f2] shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"
          }`}
      >
        <div className="flex h-full flex-col overflow-y-auto p-4 sm:p-6">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h2 className="truncate text-2xl font-extrabold tracking-tight text-zinc-900 sm:text-[32px]">
                {coupon.Code}
              </h2>

              <div className="mt-3 inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700">
                {coupon.value}% discount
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

          <div className="grid gap-y-4 text-sm text-zinc-700 sm:grid-cols-[150px_1fr] sm:gap-y-5 sm:text-[15px]">
            <span className="text-zinc-500">Coupon code</span>
            <span className="font-medium text-zinc-900">{coupon.Code}</span>

            <span className="text-zinc-500">Discount value</span>
            <span className="font-medium text-zinc-900">{coupon.value}%</span>

            <span className="text-zinc-500">Days valid</span>
            <span className="font-medium text-zinc-900">
              {coupon.daysOfTheCopon} days
            </span>

            <span className="text-zinc-500">Expires at</span>
            <span className="font-medium text-zinc-900">
              {coupon.expiresAt}
            </span>
          </div>
        </div>
      </aside>
    </>
  );
}

function CouponsTable({
  coupons,
  pageInfo,
  onPageChange,
  onDelete,
}: {
  coupons: CouponRow[];
  pageInfo: PageInfo;
  onPageChange: (page: number) => void;
  onDelete: (_id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [selectedCouponId, setSelectedCouponId] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();

    return coupons.filter((row) => {
      return q.length === 0 || row.Code.toLowerCase().includes(q);
    });
  }, [coupons, search]);

  const selectedCoupon =
    coupons.find((row) => row._id === selectedCouponId) ?? null;

  const currentPage = pageInfo.page;
  const totalPages = pageInfo.totalPages;
  const totalItems = pageInfo.totalItems;

  const openCoupon = (_id: string) => {
    setSelectedCouponId(_id);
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
                <th className="pb-2 font-medium">Code</th>
                <th className="pb-2 font-medium">Value</th>
                <th className="pb-2 font-medium">Days</th>
                <th className="pb-2 font-medium">Expires At</th>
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
                    No coupons found
                  </td>
                </tr>
              ) : (
                filteredRows.map((row) => (
                  <tr
                    key={row._id}
                    className="text-sm text-zinc-800 hover:bg-zinc-50"
                  >
                    <td className="py-2 font-semibold">{row.Code}</td>
                    <td className="py-2">{row.value}%</td>
                    <td className="py-2">{row.daysOfTheCopon} days</td>
                    <td className="py-2">{row.expiresAt}</td>
                    <td className="py-2">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => openCoupon(row._id)}
                          className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-900 transition hover:bg-zinc-50"
                        >
                          View
                        </button>

                        <button
                          type="button"
                          onClick={() => onDelete(row._id)}
                          className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-700 transition hover:bg-rose-100"
                        >
                          Delete
                        </button>
                      </div>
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
              No coupons found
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
                      onClick={() => openCoupon(row._id)}
                      className="truncate text-left text-sm font-semibold text-zinc-900"
                    >
                      {row.Code}
                    </button>
                    <p className="mt-1 text-xs text-zinc-500">
                      {row.expiresAt}
                    </p>
                  </div>

                  <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700">
                    {row.value}%
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs text-zinc-500">Validity</span>
                  <span className="text-sm font-semibold text-zinc-900">
                    {row.daysOfTheCopon} days
                  </span>
                </div>

                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => openCoupon(row._id)}
                    className="flex-1 rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-medium text-zinc-900"
                  >
                    View details
                  </button>

                  <button
                    type="button"
                    onClick={() => onDelete(row._id)}
                    className="flex-1 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700"
                  >
                    Delete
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

      <CouponSidePanel
        open={open}
        onClose={() => setOpen(false)}
        coupon={selectedCoupon}
      />
    </>
  );
}

export default function CouponsPage() {
  const { storeID } = useAuth();
  const [page, setPage] = useState(1);

  const { data, isLoading, isError, error, isFetching } = useShowCopons(
    storeID ?? "",
    page
  );

  const coupons: CouponRow[] = data?.data ?? [];

  const pageInfo: PageInfo = {
    page: data?.page ?? page,
    totalPages: Math.max(1, data?.totalPages ?? 1),
    totalItems: data?.total ?? coupons.length,
  };

  const { mutate: deleteCoupon, isPending: isDeleting } = useDeleteCopon();

const handleDelete = (_id: string) => {
  deleteCoupon(
    {
      storeId: storeID!,
      _id,
    },
    {
      onSuccess: (data) => {
         toast.success(data);
      },
      onError: (error: any) => {
        toast.error(
          error?.response?.data || "Failed to delete coupon"
        );

      },
    }
  );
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
        <div className="p-4 text-sm text-zinc-600">Loading coupons...</div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-[#f7f5f2]">
        <TopTabs />
        <div className="p-4 text-sm text-red-600">
          Error loading coupons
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
            Updating coupons...
          </div>
        )}

        <StatPill coupons={coupons} totalCoupons={pageInfo.totalItems} />

        <CouponsTable
          coupons={coupons}
          pageInfo={pageInfo}
          onPageChange={setPage}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}