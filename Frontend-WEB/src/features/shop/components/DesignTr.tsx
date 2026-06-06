import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../../../contexts/AuthProvider";
import { useGetTheme } from "../hooks/useGetTheme";
import { useUpdateTheme } from "../hooks/useUpdateTheme";

const BASE_BG = ["#f5f5f5", "#ffffff", "#eff6ff", "#111827"];
const BASE_BTN = ["#111111", "#2563eb", "#059669", "#dc2626", "#ffffff"];

const ColorSwatch = ({
  color,
  selected,
  onClick,
}: {
  color: string;
  selected: boolean;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`h-9 w-9 rounded-full border-2 transition ${
      selected ? "scale-110 border-zinc-900" : "border-zinc-200"
    }`}
    style={{ backgroundColor: color }}
    title={color}
  />
);

export default function DesignColourPage() {
  const { storeID } = useAuth();

  const [bgColors, setBgColors] = useState<string[]>(BASE_BG);
  const [btnColors, setBtnColors] = useState<string[]>(BASE_BTN);

  const [bgHex, setBgHex] = useState(BASE_BG[0]);
  const [btnHex, setBtnHex] = useState(BASE_BTN[0]);

  const [dirty, setDirty] = useState(false);

  const { data, isLoading, isError, error } = useGetTheme(storeID ?? "");
  const { mutate: updateTheme, isPending } = useUpdateTheme();

  useEffect(() => {
    if (!data) return;

    const bgColor = data?.bgColor ?? BASE_BG[0];
    const btColor = data?.btColor ?? BASE_BTN[0];

    setBgHex(bgColor);
    setBtnHex(btColor);

    setBgColors((prev) => {
      if (prev.includes(bgColor)) return prev;
      return [...prev, bgColor];
    });

    setBtnColors((prev) => {
      if (prev.includes(btColor)) return prev;
      return [...prev, btColor];
    });

    setDirty(false);
  }, [data]);

  const addBgColor = () => {
    const color = bgHex.trim();

    if (!color || bgColors.includes(color)) return;

    setBgColors((prev) => [...prev, color]);
  };

  const addBtnColor = () => {
    const color = btnHex.trim();

    if (!color || btnColors.includes(color)) return;

    setBtnColors((prev) => [...prev, color]);
  };

  const handleSave = () => {
    if (!storeID) {
      toast.error("No store selected");
      return;
    }

    if (!bgHex.trim()) {
      toast.error("Background colour is required");
      return;
    }

    if (!btnHex.trim()) {
      toast.error("Button colour is required");
      return;
    }

    updateTheme(
      {
        storeId: storeID,
        bgColor: bgHex,
        btColor: btnHex,
      },
      {
        onSuccess: (data) => {
          toast.success(data || "Theme updated successfully");
          setDirty(false);
        },
        onError: (error: any) => {
          toast.error(error?.response?.data || "Failed to update theme");
        },
      }
    );
  };

  if (!storeID) {
    return (
      <div className="min-h-screen bg-[#f7f5f2]">
        <div className="flex flex-wrap items-center gap-3 border-b border-zinc-200">
          <h1 className="m-3 text-lg font-semibold text-zinc-900">
            Design Management
          </h1>
        </div>

        <div className="p-5 text-sm text-zinc-600">No store selected</div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#f7f5f2]">
        <div className="flex flex-wrap items-center gap-3 border-b border-zinc-200">
          <h1 className="m-3 text-lg font-semibold text-zinc-900">
            Design Management
          </h1>
        </div>

        <div className="p-5 text-sm text-zinc-600">Loading theme...</div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="min-h-screen bg-[#f7f5f2]">
        <div className="flex flex-wrap items-center gap-3 border-b border-zinc-200">
          <h1 className="m-3 text-lg font-semibold text-zinc-900">
            Design Management
          </h1>
        </div>

        <div className="p-5 text-sm text-red-600">
          Error loading theme
          <p className="mt-1">
            {error instanceof Error ? error.message : "Unknown error"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f5f2]">
      <div className="flex flex-wrap items-center gap-3 border-b border-zinc-200">
        <h1 className="m-3 text-lg font-semibold text-zinc-900">
          Design Management
        </h1>
      </div>

      <div className="mx-auto max-w-3xl space-y-6 gap-3 px-5 py-5 lg:px-7">
        <div className="rounded-[28px] border border-zinc-200 bg-white p-6 shadow-sm">
          <h2 className="mb-2 text-xl font-semibold text-zinc-900">
            Background colour
          </h2>

          <p className="mb-4 text-sm text-zinc-500">
            Choose a colour or write any CSS colour value like #000000.
          </p>

          <div className="mb-4 flex flex-wrap gap-3">
            {bgColors.map((color) => (
              <ColorSwatch
                key={color}
                color={color}
                selected={bgHex === color}
                onClick={() => {
                  setBgHex(color);
                  setDirty(true);
                }}
              />
            ))}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={bgHex}
              onChange={(e) => {
                setBgHex(e.target.value);
                setDirty(true);
              }}
              placeholder="#f5f5f5"
              className="flex-1 rounded-xl border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-zinc-500 focus:ring-2 focus:ring-zinc-200"
            />

            <button
              type="button"
              onClick={addBgColor}
              className="rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm font-semibold shadow-sm hover:bg-zinc-50"
            >
              Add
            </button>
          </div>
        </div>

        <div className="rounded-[28px] border border-zinc-200 bg-white p-6 shadow-sm">
          <h2 className="mb-2 text-xl font-semibold text-zinc-900">
            Button colour
          </h2>

          <p className="mb-4 text-sm text-zinc-500">
            Choose a colour or write any CSS colour value like #2563eb.
          </p>

          <div className="mb-4 flex flex-wrap gap-3">
            {btnColors.map((color) => (
              <ColorSwatch
                key={color}
                color={color}
                selected={btnHex === color}
                onClick={() => {
                  setBtnHex(color);
                  setDirty(true);
                }}
              />
            ))}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={btnHex}
              onChange={(e) => {
                setBtnHex(e.target.value);
                setDirty(true);
              }}
              placeholder="#111111"
              className="flex-1 rounded-xl border border-zinc-300 px-4 py-3 text-sm outline-none focus:border-zinc-500 focus:ring-2 focus:ring-zinc-200"
            />

            <button
              type="button"
              onClick={addBtnColor}
              className="rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm font-semibold shadow-sm hover:bg-zinc-50"
            >
              Add
            </button>
          </div>
        </div>

        

        <div className="flex justify-end">
          <button
            type="button"
            disabled={!dirty || isPending}
            onClick={handleSave}
            className={`rounded-xl px-6 py-3 text-sm font-semibold transition ${
              dirty && !isPending
                ? "bg-zinc-900 text-white shadow hover:bg-zinc-800"
                : "cursor-not-allowed bg-zinc-300 text-zinc-500"
            }`}
          >
            {isPending ? "Saving..." : "Save changes"}
          </button>
        </div>
      </div>
    </div>
  );
}