import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import toast from "react-hot-toast";
import { useAuth } from "../../../contexts/AuthProvider";
import { useGetBank } from "../hooks/useGetBank";
import { useCreateBank } from "../hooks/useCreateBank";

type BankStatus = "approved" | "pending" | "rejected";

type BankData = {
  iban: string;
  bankName: string;
  name: string;
  status: BankStatus;
};

type BankInfoModalProps = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function BankInfoModal({ open, setOpen }: BankInfoModalProps) {
  const [mounted, setMounted] = useState(false);

  const [form, setForm] = useState({
    iban: "",
    bankName: "",
    name: "",
  });

  const { storeID } = useAuth();

  const { data, isLoading } = useGetBank(storeID || "");
  const { mutate, isPending } = useCreateBank();

  const bankInfo = data as BankData | null | undefined;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (bankInfo) {
      setForm({
        iban: bankInfo.iban || "",
        bankName: bankInfo.bankName || "",
        name: bankInfo.name || "",
      });
    }
  }, [bankInfo]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSave = () => {
    if (!storeID) {
      toast.error("No store selected");
      return;
    }

    mutate(
      {
        storeId: storeID,
        iban: form.iban,
        bankName: form.bankName,
        name: form.name,
      },
      {
        onSuccess: (res: any) => {
          toast.success(res || "Bank information saved");
          setOpen(false);
        },
        onError: (error: any) => {
          toast.error(
            error?.response?.data ||
              error?.response?.data ||
              "Something went wrong"
          );
        },
      }
    );
  };

  if (!mounted || !open) return null;

  const status = bankInfo?.status || "pending";

  const statusStyle =
    status === "approved"
      ? "bg-green-100 text-green-700"
      : status === "pending"
      ? "bg-yellow-100 text-yellow-700"
      : "bg-red-100 text-red-700";

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 p-4"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Bank Information</h2>

          <button
            type="button"
            onClick={() => setOpen(false)}
            className="cursor-pointer text-xl"
          >
            ✕
          </button>
        </div>

        {isLoading ? (
          <p className="text-sm text-gray-500">Loading bank information...</p>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700">
                Account Name
              </label>

              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Account name"
                className="w-full rounded-lg border px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700">
                Bank Name
              </label>

              <input
                name="bankName"
                value={form.bankName}
                onChange={handleChange}
                placeholder="Bank name"
                className="w-full rounded-lg border px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700">
                IBAN
              </label>

              <input
                name="iban"
                value={form.iban}
                onChange={handleChange}
                placeholder="IBAN"
                className="w-full rounded-lg border px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700">
                Status
              </label>

              <span
                className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${statusStyle}`}
              >
                {status}
              </span>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={handleSave}
          disabled={isPending || isLoading}
          className="mt-6 w-full cursor-pointer rounded-lg bg-purple-600 py-2 text-sm font-medium text-white hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? "Saving..." : "Save Changes"}
        </button>
      </div>
    </div>,
    document.body
  );
}