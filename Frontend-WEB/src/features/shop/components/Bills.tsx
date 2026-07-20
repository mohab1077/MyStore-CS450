import { useEffect, useState } from "react";
import toast from "react-hot-toast";


import { useQuery } from "@tanstack/react-query";
import { useUpdateBills } from "../hooks/useUpdateBills";
import { getShopBills } from "../api/getALLShopBills";
import { useGetShopBills } from "../hooks/useGetALLShopBills";
import { queryClient } from "../../../app/queryClient";

interface IBankInfo {
    iban: string;
    bankName: string;
    name: string;
    status: "approved" | "pending" | "rejected";
}
type BillRow = {
    _id: string;
    balance: number;
    lastCalculatedBalance: string;
    websiteId: string;
    ShopName: string;
    bankinfo: IBankInfo | null;
};

type BillsResponse = {
    data: BillRow[];
    page: number;
    totalPages: number;
    total: number;
};



function normalizeResponse(data: any): BillsResponse {
    return data?.msg ?? data;
}

function formatDate(value?: string) {
    if (!value) return "-";
    return new Date(value).toLocaleString();
}

function TopTabs() {
    return (
        <div className="flex flex-col gap-3 border-b border-zinc-200 bg-[#f7f5f2] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="text-lg font-semibold text-zinc-900">Bills Management</h1>
        </div>
    );
}

function BillSidePanel({
    open,
    onClose,
    bill,
}: {
    open: boolean;
    onClose: () => void;
    bill: BillRow | null;
}) {
    if (!bill) return null;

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
                className={`fixed right-0 top-0 z-50 h-screen w-full max-w-[580px] border-l border-zinc-200 bg-[#f7f5f2] shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <div className="flex h-full flex-col overflow-y-auto p-4 sm:p-6">
                    <div className="mb-6 flex items-start justify-between gap-4">
                        <div className="min-w-0">
                            <h2 className="truncate text-2xl font-extrabold tracking-tight text-zinc-900 sm:text-[34px]">
                                {bill.ShopName}
                            </h2>
                            <p className="mt-2 break-all text-sm text-zinc-500">
                                {bill.websiteId}
                            </p>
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
                        <div className="text-sm text-zinc-500">Current balance</div>
                        <div className="mt-2 text-4xl font-extrabold text-zinc-900">
                            {bill.balance} LYD
                        </div>
                    </div>

                    <div className="mt-6 grid gap-y-4 text-sm text-zinc-700 sm:grid-cols-[170px_1fr] sm:gap-y-5 sm:text-[15px]">
                        <span className="text-zinc-500">Shop ID</span>
                        <span className="break-all font-medium text-zinc-900">{bill._id}</span>

                        <span className="text-zinc-500">Shop name</span>
                        <span className="font-medium text-zinc-900">{bill.ShopName}</span>

                        <span className="text-zinc-500">Website ID</span>
                        <span className="break-all font-medium text-zinc-900">{bill.websiteId}</span>

                        <span className="text-zinc-500">Balance</span>
                        <span className="font-medium text-zinc-900">{bill.balance} LYD</span>

                        <span className="text-zinc-500">Last calculated</span>
                        <span className="font-medium text-zinc-900">
                            {formatDate(bill.lastCalculatedBalance)}
                        </span>
                        <span className="text-zinc-500">Bank Name</span>
                        <span className="font-medium text-zinc-900">
                            {bill.bankinfo?.bankName ?? "-"}
                        </span>

                        <span className="text-zinc-500">Account Name</span>
                        <span className="font-medium text-zinc-900">
                            {bill.bankinfo?.name ?? "-"}
                        </span>

                        <span className="text-zinc-500">IBAN</span>
                        <span className="font-medium text-zinc-900 break-all">
                            {bill.bankinfo?.iban ?? "-"}
                        </span>

                        <span className="text-zinc-500">Status</span>
                        <span className="font-medium text-zinc-900">
                            {bill.bankinfo?.status ?? "-"}
                        </span>
                    </div>
                </div>
            </aside>
        </>
    );
}

function BillsTable({
    rows,
    setRows,
}: {
    rows: BillRow[];
    setRows: React.Dispatch<React.SetStateAction<BillRow[]>>;
}) {
    const [open, setOpen] = useState(false);
    const [selectedBillId, setSelectedBillId] = useState<string | null>(null);
    const [amounts, setAmounts] = useState<Record<string, string>>({});

    const updateMutation = useUpdateBills();

    const selectedBill = rows.find((row) => row._id === selectedBillId) ?? null;

    const openBill = (id: string) => {
        setSelectedBillId(id);
        setOpen(true);
    };

    const handleUpdate = (id: string) => {
        const amountValue = amounts[id];
        const amount = Number(amountValue);

        if (!amountValue || Number.isNaN(amount) || amount <= 0) {
            toast.error("Enter valid amount");
            return;
        }

        updateMutation.mutate(
            { _id: id, amount },
            {
                onSuccess: (data: any) => {
                    toast.success(data || "Bill updated successfully");
                    queryClient.invalidateQueries({
                        queryKey: ["admin", "shop-bills"],
                    });

                    setRows((prev) =>
                        prev.map((row) =>
                            row._id === id
                                ? { ...row, balance: Math.max(row.balance - amount, 0) }
                                : row
                        )
                    );

                    setAmounts((prev) => ({ ...prev, [id]: "" }));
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
                            <th className="pb-2 font-medium">Shop Name</th>
                            <th className="pb-2 font-medium">Website ID</th>
                            <th className="pb-2 font-medium">Balance</th>
                            <th className="pb-2 font-medium">Last Calculated</th>
                            <th className="pb-2 font-medium">Amount</th>
                            <th className="pb-2 font-medium">Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {rows.map((row) => (
                            <tr key={row._id} className="text-sm text-zinc-800 hover:bg-zinc-50">
                                <td className="py-2 font-semibold">{row.ShopName}</td>
                                <td className="py-2 break-all text-zinc-600">{row.websiteId}</td>
                                <td className="py-2 font-semibold">{row.balance} LYD</td>
                                <td className="py-2 text-zinc-600">
                                    {formatDate(row.lastCalculatedBalance)}
                                </td>

                                <td className="py-2">
                                    <input
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={amounts[row._id] ?? ""}
                                        onChange={(e) =>
                                            setAmounts((prev) => ({
                                                ...prev,
                                                [row._id]: e.target.value,
                                            }))
                                        }
                                        placeholder="Amount"
                                        className="h-9 w-28 rounded-lg border border-zinc-300 bg-white px-2 text-xs outline-none focus:border-zinc-900"
                                    />
                                </td>

                                <td className="py-2">
                                    <div className="flex gap-2">
                                        <button
                                            type="button"
                                            onClick={() => openBill(row._id)}
                                            className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-900 transition hover:bg-zinc-50"
                                        >
                                            View
                                        </button>

                                        <button
                                            type="button"
                                            disabled={updateMutation.isPending}
                                            onClick={() => handleUpdate(row._id)}
                                            className="rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-zinc-800 disabled:opacity-50"
                                        >
                                            Update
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
                                    onClick={() => openBill(row._id)}
                                    className="truncate text-sm font-semibold text-zinc-900"
                                >
                                    {row.ShopName}
                                </button>

                                <p className="mt-1 break-all text-xs text-zinc-500">
                                    {row.websiteId}
                                </p>
                            </div>

                            <div className="shrink-0 rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">
                                {row.balance} LYD
                            </div>
                        </div>

                        <div className="mt-3 space-y-2 text-xs text-zinc-600">
                            <div>
                                <div className="text-zinc-400">Last Calculated</div>
                                <div className="mt-1 font-medium text-zinc-900">
                                    {formatDate(row.lastCalculatedBalance)}
                                </div>
                            </div>
                        </div>

                        <div className="mt-3 flex gap-2">
                            <input
                                type="number"
                                min="0"
                                step="0.01"
                                value={amounts[row._id] ?? ""}
                                onChange={(e) =>
                                    setAmounts((prev) => ({
                                        ...prev,
                                        [row._id]: e.target.value,
                                    }))
                                }
                                placeholder="Amount"
                                className="h-10 min-w-0 flex-1 rounded-lg border border-zinc-300 bg-white px-3 text-xs outline-none focus:border-zinc-900"
                            />

                            <button
                                type="button"
                                disabled={updateMutation.isPending}
                                onClick={() => handleUpdate(row._id)}
                                className="rounded-lg bg-zinc-900 px-3 py-2 text-xs font-medium text-white disabled:opacity-50"
                            >
                                Update
                            </button>
                        </div>

                        <button
                            type="button"
                            onClick={() => openBill(row._id)}
                            className="mt-2 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-xs font-medium text-zinc-900"
                        >
                            View details
                        </button>
                    </div>
                ))}
            </div>

            <BillSidePanel
                open={open}
                onClose={() => setOpen(false)}
                bill={selectedBill}
            />
        </div>
    );
}

export default function BillsManagementPage() {
    const [page, setPage] = useState(1);
    const [rows, setRows] = useState<BillRow[]>([]);

    const { data, isLoading, isError, isFetching } = useGetShopBills(page);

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
        return <div className="p-4">Loading bills...</div>;
    }

    if (isError) {
        return <div className="p-4">Something went wrong</div>;
    }

    return (
        <div className="min-h-screen bg-[#f7f5f2]">
            <TopTabs />

            <div className="space-y-4 p-4">
                {isFetching && (
                    <p className="text-sm text-zinc-500">Updating bills...</p>
                )}

                <BillsTable rows={rows} setRows={setRows} />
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