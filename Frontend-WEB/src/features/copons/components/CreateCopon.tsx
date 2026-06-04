import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import toast from "react-hot-toast";
import { useAuth } from "../../../contexts/AuthProvider";
import { useCreateCopon } from "../hooks/useCreateCopon";

type CoponFormModalProps = {
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  open: boolean;
};

export default function CoponFormModal({ setOpen, open }: CoponFormModalProps) {
  const { storeID } = useAuth();
  const { mutate: createCoupon, isPending } = useCreateCopon();

  const [mounted, setMounted] = useState(false);

  const [form, setForm] = useState({
    Code: "",
    value: "",
    days: "",
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = () => {
    if (!storeID) {
      toast.error("No store selected");
      return;
    }

    if (!form.Code.trim()) {
      toast.error("Coupon code is required");
      return;
    }

    if (!form.value || Number(form.value) <= 0) {
      toast.error("Coupon value is required");
      return;
    }

    if (!form.days || Number(form.days) <= 0) {
      toast.error("Coupon days is required");
      return;
    }

    createCoupon(
      {
        storeId: storeID,
        Code: form.Code,
        value: Number(form.value),
        daysOfTheCopon: Number(form.days),
      },
      {
        onSuccess: (res) => {
          toast.success(res || "Coupon created successfully");
          setOpen(false);
          setForm({
            Code: "",
            value: "",
            days: "",
          });
        },
        onError: (error: any) => {
          toast.error(error?.response?.data || "Failed to create coupon");
          console.log("Create coupon error:", error);
        },
      }
    );
  };

  if (!mounted || !open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 p-4"
      onClick={() => setOpen(false)}
    >
      <div
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Create Coupon</h2>

          <button type="button" onClick={() => setOpen(false)}>
            ✕
          </button>
        </div>

        <div className="space-y-3">
          <input
            name="Code"
            value={form.Code}
            placeholder="Coupon code"
            onChange={handleChange}
            className="w-full rounded-lg border px-3 py-2 text-sm"
          />

          <input
            name="value"
            value={form.value}
            placeholder="Discount value"
            onChange={handleChange}
            type="number"
            className="w-full rounded-lg border px-3 py-2 text-sm"
          />

          <input
            name="days"
            value={form.days}
            placeholder="Days"
            onChange={handleChange}
            type="number"
            className="w-full rounded-lg border px-3 py-2 text-sm"
          />
        </div>

        <button
          type="button"
          disabled={isPending}
          onClick={handleSubmit}
          className="mt-5 w-full rounded-lg bg-purple-600 py-2 text-sm font-medium text-white hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? "Creating..." : "Submit"}
        </button>
      </div>
    </div>,
    document.body
  );
}