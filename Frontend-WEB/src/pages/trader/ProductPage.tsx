import { useEffect, useState } from "react";
import { useAuth } from "../../contexts/AuthProvider";
import ProductManagementPage, {
  type ProductRow,
} from "../../features/products/components/ProductHome";
import { useGetTraderProducts } from "../../features/products/hooks/useGetTraderProducts";

export default function ProductPage() {
  const { storeID } = useAuth();

  const [products, setProducts] = useState<ProductRow[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);

  const [isSpecialMode, setIsSpecialMode] = useState(false);

  const { data, isLoading, error } = useGetTraderProducts(storeID ?? "", page);

  useEffect(() => {
    if (data) {
      setProducts(data.data ?? []);
      setTotalPages(Math.max(1, data.totalPages || 1));
    }
  }, [data]);

  if (!storeID) {
    return <h1>No store selected</h1>;
  }

  if (isLoading) {
    return <h1>Loading...</h1>;
  }

  if (error) {
    return <h1>Error...</h1>;
  }

  return (
    <div className="min-w-0 flex-1 pt-16 md:pt-0">
      <ProductManagementPage
        data={products}
        onModeChange={setIsSpecialMode}
      />

      {!isSpecialMode && (
        <div className="mt-2 flex flex-col gap-4 border-t border-zinc-100 pt-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center justify-center gap-8 text-zinc-400 sm:flex-1">
            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
              className="cursor-pointer rounded-md text-3xl disabled:cursor-not-allowed disabled:opacity-30"
            >
              ‹
            </button>

            <span className="text-sm text-zinc-700">
              {page} / {totalPages}
            </span>

            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((prev) => prev + 1)}
              className="cursor-pointer rounded-md text-3xl disabled:cursor-not-allowed disabled:opacity-30"
            >
              ›
            </button>
          </div>
        </div>
      )}
    </div>
  );
}