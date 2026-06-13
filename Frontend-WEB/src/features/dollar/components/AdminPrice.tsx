import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { useGetDollarPrice } from "../hooks/useGetDollarPrice";
import { useEditDollarPrice } from "../hooks/useEditDollarPrice";

type DollarPrice = {
    _id?: string;
    price: number;
    lastuptade: string;
};

function normalizeResponse(data: any): DollarPrice | null {
    return data?.msg ?? data ?? null;
}

function formatDate(value?: string) {
    if (!value) return "-";
    return new Date(value).toLocaleString();
}

function TopTabs() {
    return (
        <div className="flex flex-col gap-3 border-b border-zinc-200 bg-[#f7f5f2] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="text-lg font-semibold text-zinc-900">
                Dollar Price Management
            </h1>
        </div>
    );
}

export default function DollarPriceManagementPage() {
    const [price, setPrice] = useState("");

    const { data, isLoading, isError, isFetching } = useGetDollarPrice();
    const editMutation = useEditDollarPrice();



    useEffect(() => {
        console.log(data)
        if (data?.price !== undefined) {
            setPrice(String(data.price));
        }
    }, [data]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const numericPrice = Number(price);

        if (!price.trim() || Number.isNaN(numericPrice) || numericPrice <= 0) {
            toast.error("Enter valid dollar price");
            return;
        }

        editMutation.mutate(
            { price: numericPrice },
            {
                onSuccess: (data: any) => {
                    toast.success(data?.msg || "Dollar price updated successfully");
                },
                onError: (error: any) => {
                    toast.error(error?.response?.data || "Something went wrong");
                },
            }
        );
    };

    if (isLoading) {
        return <div className="p-4">Loading dollar price...</div>;
    }

    if (isError) {
        return <div className="p-4">Something went wrong</div>;
    }

    return (
        <div className="min-h-screen bg-[#f7f5f2]">
            <TopTabs />

            <div className="space-y-4 p-4">
                {isFetching && (
                    <p className="text-sm text-zinc-500">Updating dollar price...</p>
                )}

                <div className="grid gap-4 lg:grid-cols-[1fr_420px]">
                    <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
                        <div className="text-sm text-zinc-500">Current dollar price</div>

                        <div className="mt-3 text-5xl font-extrabold tracking-tight text-zinc-900">
                            {data?.price ?? 0}
                        </div>

                        <div className="mt-4 rounded-xl border border-zinc-200 bg-zinc-50 p-4">
                            <div className="text-sm text-zinc-500">Last update</div>
                            <div className="mt-1 text-sm font-medium text-zinc-900">
                                {formatDate(data?.lastuptade)}
                            </div>
                        </div>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm"
                    >
                        <h2 className="text-lg font-semibold text-zinc-900">
                            Edit dollar price
                        </h2>

                        <p className="mt-1 text-sm text-zinc-500">
                            Enter the new dollar price and save changes.
                        </p>

                        <div className="mt-5">
                            <label className="text-sm font-medium text-zinc-700">
                                New price
                            </label>

                            <input
                                type="number"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                step="0.01"
                                min="0"
                                placeholder="Enter price..."
                                className="mt-2 h-11 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm text-zinc-900 outline-none focus:border-zinc-900"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={editMutation.isPending}
                            className="mt-5 h-11 w-full rounded-lg bg-zinc-900 px-4 text-sm font-medium text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {editMutation.isPending ? "Saving..." : "Save changes"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}