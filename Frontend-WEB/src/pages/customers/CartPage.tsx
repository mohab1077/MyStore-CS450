import React, { useEffect, useState } from "react";
import {
  Trash2 as TrashIcon,
  Heart as HeartIcon,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import { useGetWebsite } from "../../features/shop/hooks/usegetwebsite";
import { useGetCart } from "../../features/cart/hooks/useGetCart";
import { useEditCart } from "../../features/cart/hooks/useEditCart";
import { useDeleteCart } from "../../features/cart/hooks/useDeleteCart";
import { useGetCustomerInfo } from "../../features/customers/hooks/useGetCustomerInfo";
import { useCreateOrder } from "../../features/orders/hooks/useCreateOrder";
import { useValidCopon } from "../../features/copons/hooks/useValidCopon";
import { useQueryClient } from "@tanstack/react-query";
import { cartKeys } from "../../features/cart/api/cartKeys";


type CartItem = {
  productId: string;
  quantity: number;
  price: number;
  name: string;
};

type AddressItem = {
  name: string;
  googleMapLink: string;
};

const format = (n: number) => `${n.toFixed(2)} LYD`;

export default function BagPage() {
  const { websiteId } = useParams();
  const navigate = useNavigate();




  const { data: website } = useGetWebsite(websiteId || "");
  const storeId = website?._id;
  const payment = website?.activePayments ?? [];

  const { data: cart, isLoading, isError } = useGetCart(storeId || "");
  const { data: customerInfo } = useGetCustomerInfo();

  const { mutate: editCart, isPending: editingCart } = useEditCart();
  const { mutate: deleteCart, isPending: deletingCart } = useDeleteCart();
  const { mutate: createOrder, isPending: creatingOrder } = useCreateOrder();
  const { mutate: checkCopon, isPending: checkingCopon } = useValidCopon();
  const queryClient = useQueryClient();

  const [promoOpen, setPromoOpen] = useState(false);
  const [code, setCode] = useState("");
  const [validCode, setValidCode] = useState("");
  const [selectedAddr, setSelectedAddr] = useState("");

  const [method, setMethod] = useState<| "stripe" | "moamalat">(
    "stripe"
  );

  const items: CartItem[] = cart?.items || [];
  const addresses: AddressItem[] = customerInfo?.addresses || [];

  useEffect(() => {
    if (addresses.length > 0 && !selectedAddr) {
      setSelectedAddr(addresses[0].googleMapLink);
    }
  }, [addresses, selectedAddr]);

  const [discountPercent, setDiscountPercent] = useState(0);

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const discount = (subtotal * discountPercent) / 100;
  const total = subtotal - discount;
  const selectedAddressObj = addresses.find(
    (a) => a.googleMapLink === selectedAddr
  );

  const handleEditQty = (productId: string, quantity: number) => {
    if (!storeId) return;

    if (quantity < 1) {
      toast.error("Quantity must be at least 1");
      return;
    }

    editCart(
      {
        _id: productId,
        storeId,
        quatity: quantity,
      },
      {
        onSuccess: () => {
          toast.success("Quantity updated");
        },
        onError: (err: any) => {
          toast.error(err?.response?.data?.msg || "Failed to update quantity");
        },
      }
    );
  };

  const handleDeleteItem = (productId: string) => {
    if (!storeId) return;

    deleteCart(
      {
        _id: productId,
        storeId,
      },
      {
        onSuccess: () => {
          toast.success("Item removed");
        },
        onError: (err: any) => {
          toast.error(err?.response?.data?.msg || "Failed to remove item");
        },
      }
    );
  };

  const handleApplyCopon = () => {
    if (!storeId || !code.trim()) return;

    checkCopon(
      {
        storeId,
        copon: code.trim(),
      },
      {
        onSuccess: (data: any) => {
          setValidCode(code.trim());
          setDiscountPercent(data.value);
          toast.success("Coupon applied");

        },
        onError: (err: any) => {
          setValidCode("");
          toast.error(err?.response?.data?.msg || "Invalid coupon");
        },
      }
    );
  };

  const handleCheckout = () => {
    if (!storeId) {
      toast.error("Shop not found");
      return;
    }

    if (items.length === 0) {
      toast.error("Cart is empty");
      return;
    }

    if (!selectedAddr) {
      toast.error("Please select address");
      return;
    }

    createOrder(
      {
        storeId,
        method,
        copon: validCode || undefined,
        address: selectedAddr,
      },
      {
        onSuccess: (data: any) => {
          toast.success("Order created successfully");

          queryClient.removeQueries({
            queryKey: cartKeys.one(storeId),
          });

          const goingto = data?.goingto || data?.msg?.goingto;

          if (goingto) {
            if (data.method == "moamalat") {
              window.location.href = goingto;
              return;
            }
            sessionStorage.setItem(
              "paymentSession",
              JSON.stringify({
                url: goingto,
                expiresAt: Date.now() + 20 * 60 * 1000,
              })
            );

            navigate(`/${websiteId}/payment`);
            return;
          }
          navigate(`/${websiteId}/orders`);
        },
        onError: (err: any) => {
          toast.error(err?.response?.data?.msg || "Failed to create order");
        },
      }
    );
  };

  if (isLoading) return <p className="p-8">Loading cart...</p>;
  if (isError) return <p className="p-8 text-red-500">Failed to load cart</p>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 grid lg:grid-cols-[2fr_1fr] gap-12">
      <section>
        <h2 className="text-2xl font-semibold mb-6">Bag</h2>

        {items.length === 0 ? (
          <p className="text-gray-500">Cart is empty</p>
        ) : (
          items.map((item) => (
            <article key={item.productId} className="border-b pb-6 mb-6">
              <div className="flex justify-between flex-wrap gap-4">
                <div className="space-y-2">
                  <p className="font-medium leading-snug">{item.name}</p>

                  <div className="flex items-center gap-2 text-sm">
                    <span>Qty</span>

                    <input
                      type="number"
                      min={1}
                      value={item.quantity}
                      disabled={editingCart}
                      onChange={(e) =>
                        handleEditQty(item.productId, Number(e.target.value))
                      }
                      className="w-20 border rounded px-2 py-1"
                    />
                  </div>
                </div>

                <p className="font-medium">
                  {format(item.price * item.quantity)}
                </p>
              </div>

              <div className="flex items-center gap-4 mt-4 text-gray-600">
                <button className="hover:text-black">
                  <HeartIcon className="w-5 h-5" />
                </button>

                <button
                  className="hover:text-black disabled:opacity-50"
                  disabled={deletingCart}
                  onClick={() => handleDeleteItem(item.productId)}
                >
                  <TrashIcon className="w-5 h-5" />
                </button>
              </div>
            </article>
          ))
        )}
      </section>

      <aside className="lg:sticky lg:top-16 h-fit">
        <h3 className="text-2xl font-semibold mb-6">Summary</h3>

        <div className="border p-6 rounded-lg space-y-6 text-sm">
          <button
            className="flex items-center gap-1 font-medium"
            onClick={() => setPromoOpen(!promoOpen)}
          >
            Promo Code{" "}
            {promoOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {promoOpen && (
            <div className="flex gap-2 mt-2">
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Enter Code"
                className="flex-1 border rounded px-3 py-2"
              />

              <button
                onClick={handleApplyCopon}
                className="bg-black text-white px-4 py-2 rounded disabled:opacity-50"
                disabled={!code.trim() || checkingCopon}
              >
                {checkingCopon ? "..." : "Apply"}
              </button>
            </div>
          )}

          {validCode && (
            <p className="text-green-600 text-xs">Coupon applied: {validCode}</p>
          )}

          <div className="space-y-2">
            <span className="font-medium">Shipping Address</span>

            {addresses.length > 0 ? (
              <select
                value={selectedAddr}
                onChange={(e) => setSelectedAddr(e.target.value)}
                className="w-full border rounded px-3 py-2"
              >
                {addresses.map((a, i) => (
                  <option key={i} value={a.googleMapLink}>
                    {a.name}
                  </option>
                ))}
              </select>
            ) : (
              <p className="text-gray-500">
                No addresses found. Add address from your info page.
              </p>
            )}

            {selectedAddressObj && (
              <p className="text-gray-600 text-xs break-all">
                {selectedAddressObj.googleMapLink}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <span className="font-medium">Payment Method</span>

            <div className="flex flex-col gap-2 mt-1 text-sm">
              {(payment).map((m: any) => (
                <label key={m} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="pay"
                    checked={method === m}
                    onChange={() => setMethod(m)}
                  />
                  {m}
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <Row label="Subtotal" value={format(subtotal)} />

            {discountPercent > 0 && (
              <Row label={`Discount (${discountPercent}%)`} value={`-${format(discount)}`} />
            )}
            <Row label="Shipping" value="0.00 LYD" />
          </div>

          <hr />

          <Row label="Total" value={format(total)} bold />

          <button
            onClick={handleCheckout}
            disabled={
              creatingOrder ||
              items.length === 0 ||
              !selectedAddr ||
              editingCart ||
              deletingCart
            }
            className="w-full bg-black text-white rounded-full py-4 font-medium hover:opacity-90 disabled:opacity-50"
          >
            {creatingOrder ? "Creating order..." : "Checkout"}
          </button>
        </div>
      </aside>
    </div>
  );
}

function Row({
  label,
  value,
  bold,
}: {
  label: string;
  value: string;
  bold?: boolean;
}) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className={bold ? "font-medium" : "text-gray-600"}>{label}</span>
      <span className={bold ? "font-medium" : ""}>{value}</span>
    </div>
  );
}