import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";

type ProductFormModalProps = {
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  open: boolean;
};

export default function CoponFormModal({
  setOpen,
  open,
}: ProductFormModalProps) {
  const [mounted, setMounted] = useState(false);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [form, setForm] = useState({
    Code: "",
    value: "",
    days:0
    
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

  const previews = useMemo(() => {
    return imageFiles.map((file) => ({
      file,
      url: URL.createObjectURL(file),
    }));
  }, [imageFiles]);

  useEffect(() => {
    return () => {
      previews.forEach((p) => URL.revokeObjectURL(p.url));
    };
  }, [previews]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleImagesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []) as File[];
    setImageFiles((prev) => [...prev, ...files]);
  };

  const removeImage = (index: number) => {
    setImageFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    const payload = {
      Code: form.Code,
      value: form.value,
      daysOfTheCopon : form.days
      
    };

    console.log(payload);
  };

  if (!mounted || !open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 p-4"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Add Product</h2>
          <button type="button" onClick={() => setOpen(false)}>
            ✕
          </button>
        </div>

        <div className="space-y-3">
          <input
            name="Code"
            placeholder="Code"
            onChange={handleChange}
            className="w-full rounded-lg border px-3 py-2 text-sm"
          />

          <input
            name="value"
            placeholder="value"
            onChange={handleChange}
            className="w-full rounded-lg border px-3 py-2 text-sm"
          />
          <input
            name="days"
            placeholder="days"
            onChange={handleChange}
            type="number"
            className="w-full rounded-lg border px-3 py-2 text-sm"
          />

         
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          className="mt-5 w-full rounded-lg bg-purple-600 py-2 text-sm font-medium text-white hover:bg-purple-700"
        >
          Submit
        </button>
      </div>
    </div>,
    document.body
  );
}