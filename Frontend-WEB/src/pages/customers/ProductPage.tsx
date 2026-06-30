import React, { useState, useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { useParams, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";

import { useGetProducts } from "../../features/products/hooks/useGetProducts";
import { useGetProductsByCategory } from "../../features/products/hooks/useGetProductsByCategory";
import { useSearchAllProducts } from "../../features/products/hooks/useSearchAllProducts";
import { useGetWebsite } from "../../features/shop/hooks/usegetwebsite";
import { useAddCart } from "../../features/cart/hooks/useAddCart";

interface ApiProduct {
  _id: string;
  name: string;
  price: number;
  description: string;
  imgs: string[];
  attributes: { name: string; value: string }[];
  stock: number;
  category: string;
  status: "active" | "hidden";
}

interface ProductDetailsProps {
  product: ApiProduct;
  onBack: () => void;
  onAddCart: () => void;
  loading: boolean;
}

function ProductDetails({
  product,
  onBack,
  onAddCart,
  loading,
}: ProductDetailsProps) {
  const images = product.imgs?.length ? product.imgs : ["/placeholder.png"];
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (idx >= images.length) setIdx(0);
  }, [idx, images.length]);

  return (
    <section className="px-4 py-8 max-w-6xl mx-auto animate-fade-in">
      <button
        onClick={onBack}
        className="inline-flex items-center gap-1 text-blue-600 hover:underline mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Back to products
      </button>

      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <div className="w-full aspect-square bg-gray-100 rounded-lg overflow-hidden">
            <img
              src={images[idx]}
              alt={product.name}
              className="w-full h-full object-contain"
            />
          </div>

          {images.length > 1 && (
            <div className="flex gap-2 mt-4 overflow-x-auto">
              {images.map((img, i) => (
                <button
                  key={i}
                  className={`w-16 h-16 rounded-md overflow-hidden border ${
                    idx === i ? "border-black" : "border-transparent"
                  }`}
                  onClick={() => setIdx(i)}
                >
                  <img
                    src={img}
                    alt={`product-${i}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-4">
        <div className="space-y-6">

  {/* Category */}
  <div>
    <span className="inline-flex rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
      {product.category}
    </span>
  </div>

  {/* Product Name */}
  <div>
    <h1 className="text-3xl font-bold text-gray-900">
      {product.name}
    </h1>
  </div>

  {/* Price & Stock */}
  <div className="flex items-center justify-between rounded-xl border bg-gray-50 p-4">
    <div>
      <p className="text-sm text-gray-500">Price</p>
      <p className="text-3xl font-bold text-black">
        {product.price} <span className="text-lg">LYD</span>
      </p>
    </div>

    <div className="text-right">
      <p className="text-sm text-gray-500">Stock</p>
      <p
        className={`font-semibold ${
          product.stock > 0
            ? "text-green-600"
            : "text-red-500"
        }`}
      >
        {product.stock} Available
      </p>
    </div>
  </div>

  {/* Description */}
  <div>
    <h3 className="mb-2 text-lg font-semibold text-gray-900">
      Description
    </h3>

    <div className="max-h-40 overflow-y-auto rounded-xl border bg-white p-4 text-sm leading-7 text-gray-600">
      {product.description}
    </div>
  </div>

  {/* Attributes */}
  {product.attributes?.length > 0 && (
    <div>
      <h3 className="mb-3 text-lg font-semibold text-gray-900">
        Specifications
      </h3>

      <div className="space-y-2">
        {product.attributes.map((attr, i) => (
          <div
            key={i}
            className="flex items-center justify-between rounded-lg border bg-gray-50 px-4 py-3"
          >
            <span className="font-medium text-gray-700">
              {attr.name}
            </span>

            <span className="text-gray-500">
              {attr.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  )}

</div>

          <button
            onClick={onAddCart}
            disabled={loading || product.stock <= 0}
            className="mt-auto bg-black text-white px-6 py-3 rounded-full hover:opacity-90 disabled:opacity-50 transition"
          >
            {product.stock <= 0
              ? "Out of Stock"
              : loading
              ? "Adding..."
              : "Add to Cart"}
          </button>
        </div>
      </div>
    </section>
  );
}

export default function ProductView() {
  const { websiteId } = useParams();
  const [searchParams] = useSearchParams();

  const category = searchParams.get("category") || "";
  const q = searchParams.get("q") || "";

  const [page, setPage] = useState(1);
  const [active, setActive] = useState<ApiProduct | null>(null);

  const { data: website } = useGetWebsite(websiteId || "");
  const storeId = website?._id;

  const { mutate: addCart, isPending } = useAddCart();

  const allQuery = useGetProducts(websiteId || "", page);

  const categoryQuery = useGetProductsByCategory(
    websiteId || "",
    category,
    page
  );

  const searchQuery = useSearchAllProducts(websiteId || "", q, page);

  const currentQuery = q ? searchQuery : category ? categoryQuery : allQuery;

  const { data, isLoading, isError } = currentQuery;

  const products: ApiProduct[] = data?.data || [];
  const totalPages = data?.totalPages || 1;

  useEffect(() => {
    setPage(1);
    setActive(null);
  }, [category, q]);

  const handleAddCart = () => {
    if (!active) return;

    if (!storeId) {
      toast.error("Shop not found");
      return;
    }

    addCart(
      {
        _id: active._id,
        storeId,
      },
      {
        onSuccess: () => {
          toast.success("Added to cart");
        },
        onError: (err: any) => {
          toast.error(err?.response?.data|| "Failed to add cart");
        },
      }
    );
  };

  if (active) {
    return (
      <ProductDetails
        product={active}
        onBack={() => setActive(null)}
        onAddCart={handleAddCart}
        loading={isPending}
      />
    );
  }

  if (isLoading) {
    return <p className="p-8">Loading products...</p>;
  }

  if (isError) {
    return <p className="p-8 text-red-500">Failed to load products</p>;
  }

  return (
    <section className="px-4 py-8 max-w-7xl mx-auto animate-fade-in">
      <h1 className="text-2xl font-semibold mb-6">
        {q ? `Search: ${q}` : category ? category : "Products"}
      </h1>

      {products.length === 0 ? (
        <p className="text-gray-500">No products found</p>
      ) : (
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <article
              key={p._id}
              className="flex flex-col cursor-pointer group"
              onClick={() => setActive(p)}
            >
              <div className="w-full aspect-square overflow-hidden bg-gray-100 rounded-lg">
                <img
                  src={p.imgs?.[0] || "/placeholder.png"}
                  alt={p.name}
                  className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="mt-4 space-y-1 text-sm">
                

                <h3 className="font-semibold text-base">{p.name}</h3>

                <p className="text-gray-600">Stock: {p.stock}</p>

                <p className="pt-1 font-medium">{p.price} LYD</p>
              </div>
            </article>
          ))}
        </div>
      )}

      <div className="flex justify-center items-center gap-4 mt-10">
        <button
          disabled={page <= 1}
          onClick={() => setPage((p) => p - 1)}
          className="px-4 py-2 border rounded disabled:opacity-40"
        >
          Previous
        </button>

        <span className="text-sm">
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page >= totalPages}
          onClick={() => setPage((p) => p + 1)}
          className="px-4 py-2 border rounded disabled:opacity-40"
        >
          Next
        </button>
      </div>
    </section>
  );
}