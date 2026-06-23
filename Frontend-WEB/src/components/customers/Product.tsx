import React, { useState, useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import Navbar from "./Navbar";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
export interface Product {
  id: string;
  image: string; // primary card image
  images?: string[]; // optional gallery images
  label?: string;
  name: string;
  subTitle: string;
  colors?: number;
  price: string; // formatted price
  description?: string;
}

// ---------------------------------------------------------------------------
// Demo data – replace with API data in production
// ---------------------------------------------------------------------------
const demoData: Product[] = [
  {
    id: "air-max-plus",
    image:
      "https://images.unsplash.com/photo-1528701800489-20fa9251d8ae?auto=format&fit=crop&w=600&h=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1528701800489-20fa9251d8ae?auto=format&fit=crop&w=600&h=600&q=80",
      "https://images.unsplash.com/photo-1510923690291-50b55fb4dc36?auto=format&fit=crop&w=600&h=600&q=80",
    ],
    label: "Best Seller",
    name: "Nike Air Max Plus",
    subTitle: "Men's Shoes",
    colors: 2,
    price: "$175",
    description:
      "The Nike Air Max Plus features Tuned Air technology for stability and cushioning.",
  },
  {
    id: "blazer-mid-77",
    image:
      "https://images.unsplash.com/photo-1533045821-1795dfccc3b8?auto=format&fit=crop&w=600&h=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1533045821-1795dfccc3b8?auto=format&fit=crop&w=600&h=600&q=80",
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&h=600&q=80",
    ],
    label: "Best Seller",
    name: "Nike Blazer Mid '77 Vintage",
    subTitle: "Men's Shoes",
    colors: 3,
    price: "$105",
    description:
      "A timeless basketball icon returns with vintage details and durable construction.",
  },
  {
    id: "club-fleece-hoodie",
    image:
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&h=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=600&h=600&q=80",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=600&h=600&q=80",
    ],
    label: "Best Seller",
    name: "Nike Sportswear Club Fleece",
    subTitle: "Men's Full-Zip Hoodie",
    colors: 14,
    price: "$60",
    description:
      "Soft, brushed-back fleece ideal for everyday layering and comfort.",
  },
];

// ---------------------------------------------------------------------------
// ProductDetails – replaces grid view entirely (no routing)
// ---------------------------------------------------------------------------
interface ProductDetailsProps {
  product: Product;
  onBack: () => void;
}

function ProductDetails({ product, onBack }: ProductDetailsProps) {
  const images = product.images ?? [product.image];
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    if (idx >= images.length) setIdx(0);
  }, [idx, images.length]);

  const fallback = "https://via.placeholder.com/600x600.png?text=No+Image";

  return (
    <section className="px-4 py-8 max-w-6xl mx-auto animate-fade-in">
      {/* Back button */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-1 text-blue-600 hover:underline mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Back to products
      </button>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Gallery */}
        <div>
          <div className="w-full aspect-square bg-gray-100 rounded-lg overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images[idx] ?? fallback}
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
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img}
                    alt={`thumb-${i}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col gap-4">
          {product.label && (
            <span className="text-[13px] font-medium text-[rgb(165,89,34)]">
              {product.label}
            </span>
          )}
          <h2 className="text-3xl font-semibold">{product.name}</h2>
          <p className="text-gray-600">{product.subTitle}</p>
          {product.colors && (
            <p className="text-gray-600">Available in {product.colors} colors</p>
          )}
          <p className="text-lg font-medium mt-2">{product.price}</p>
          {product.description && (
            <p className="text-sm text-gray-700 leading-relaxed mt-2 max-h-40 overflow-y-auto pr-1">
              {product.description}
            </p>
          )}
          <button className="mt-auto bg-black text-white px-6 py-3 rounded-full hover:opacity-90 transition">
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// ProductGrid – shows cards; hides when a product selected
// ---------------------------------------------------------------------------
export default function ProductView({ products = demoData }: { products?: Product[] }) {
  const [active, setActive] = useState<Product | null>(null);

  if (active) {
    return <ProductDetails product={active} onBack={() => setActive(null)} />;
  }

  return (
    <div>
    <Navbar/>
    <section className="px-4 py-8 max-w-7xl mx-auto animate-fade-in">
      <h1 className="text-2xl font-semibold mb-6">Products</h1>
      <div className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <article
            key={p.id}
            className="flex flex-col cursor-pointer group"
            onClick={() => setActive(p)}
          >
            <div className="w-full aspect-square overflow-hidden bg-gray-100 rounded-lg">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="mt-4 space-y-1 text-sm">
              {p.label && (
                <p className="text-[13px] font-medium text-[rgb(165,89,34)]">
                  {p.label}
                </p>
              )}
              <h3 className="font-semibold text-base">{p.name}</h3>
              <p className="text-gray-600">{p.subTitle}</p>
              {p.colors && (
                <p className="text-gray-600">{p.colors} Colors</p>
              )}
              <p className="pt-1 font-medium">{p.price}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Optional: simple fade-in utility (add to your global CSS)
// ---------------------------------------------------------------------------
// .animate-fade-in { animation: fadeIn 0.3s ease-out both; }
// @keyframes fadeIn {
//   from { opacity: 0; transform: translateY(8px); }
//   to   { opacity: 1; transform: translateY(0); }
// }
