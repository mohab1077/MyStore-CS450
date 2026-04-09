import React, { useMemo, useState } from "react";

type ThemeCard = {
  id: string;
  name: string;
  bgColor: string;
  buttonColor: string;
  accentColor: string;
  style: "sport" | "minimal" | "luxury" | "modern";
};

const THEMES: ThemeCard[] = [
  {
    id: "nike-style",
    name: "Sport Store",
    bgColor: "#f5f5f5",
    buttonColor: "#111111",
    accentColor: "#111111",
    style: "sport",
  },
  {
    id: "minimal-store",
    name: "Minimal Store",
    bgColor: "#faf7f2",
    buttonColor: "#1f2937",
    accentColor: "#1f2937",
    style: "minimal",
  },
  {
    id: "luxury-store",
    name: "Luxury Store",
    bgColor: "#f8f5ef",
    buttonColor: "#8b5e3c",
    accentColor: "#5b3a29",
    style: "luxury",
  },
  {
    id: "modern-store",
    name: "Modern Store",
    bgColor: "#eff6ff",
    buttonColor: "#2563eb",
    accentColor: "#1d4ed8",
    style: "modern",
  },
];

const BG_COLORS: string[] = [
  "#f5f5f5",
  "#ffffff",
  "#faf7f2",
  "#f8f5ef",
  "#eff6ff",
  "#111827",
  "#ecfdf5",
];

const BUTTON_COLORS: string[] = [
  "#111111",
  "#8b5e3c",
  "#2563eb",
  "#059669",
  "#dc2626",
  "#7c3aed",
  "#ffffff",
];

function ColorSwatch(props: {
  color: string;
  selected: boolean;
  onClick: () => void;
}) {
  const { color, selected, onClick } = props;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`h-11 w-11 rounded-full border-2 transition ${
        selected ? "scale-110 border-zinc-900" : "border-white/70"
      }`}
      style={{ backgroundColor: color }}
      title={color}
      aria-label={`Select color ${color}`}
    />
  );
}

function ThemePreviewCard(props: {
  theme: ThemeCard;
  selected: boolean;
  onSelect: () => void;
}) {
  const { theme, selected, onSelect } = props;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`rounded-3xl border bg-white p-4 text-left shadow-sm transition hover:shadow-md ${
        selected ? "border-zinc-900 ring-2 ring-zinc-900/10" : "border-zinc-200"
      }`}
    >
      <div className="mb-4 overflow-hidden rounded-2xl border border-zinc-200 bg-white">
        <div className="flex items-center justify-between px-3 py-2" style={{ backgroundColor: theme.bgColor }}>
          <div className="h-2 w-12 rounded-full bg-zinc-400" />
          <div className="flex gap-1">
            <div className="h-2 w-2 rounded-full bg-zinc-300" />
            <div className="h-2 w-2 rounded-full bg-zinc-300" />
            <div className="h-2 w-2 rounded-full bg-zinc-300" />
          </div>
        </div>
        <div className="p-3" style={{ backgroundColor: theme.bgColor }}>
          <div className="mb-3 h-14 rounded-xl bg-white/80" />
          <div className="mb-3 grid grid-cols-2 gap-2">
            <div className="h-16 rounded-xl bg-white/80" />
            <div className="h-16 rounded-xl bg-white/80" />
          </div>
          <div className="h-8 rounded-full" style={{ backgroundColor: theme.buttonColor }} />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <div className="text-base font-semibold" style={{ color: theme.accentColor }}>
            {theme.name}
          </div>
          <div className="mt-1 text-sm text-zinc-500">Website template</div>
        </div>

        {selected ? (
          <div className="rounded-full bg-zinc-900 px-3 py-1 text-xs font-medium text-white">
            Selected
          </div>
        ) : null}
      </div>
    </button>
  );
}

function WebPreview(props: {
  theme: ThemeCard;
  bgColor: string;
  buttonColor: string;
}) {
  const { theme, bgColor, buttonColor } = props;
  const buttonTextColor = buttonColor.toLowerCase() === "#ffffff" ? "#111827" : "#ffffff";
  const darkBg = bgColor.toLowerCase() === "#111827";
  const textPrimary = darkBg ? "#ffffff" : theme.accentColor;
  const textSecondary = darkBg ? "rgba(255,255,255,0.75)" : "#6b7280";
  const cardBg = darkBg ? "rgba(255,255,255,0.06)" : "#ffffff";
  const borderColor = darkBg ? "rgba(255,255,255,0.08)" : "#e5e7eb";

  if (theme.style === "sport") {
    return (
      <div className="rounded-[32px] border border-zinc-200 bg-white p-4 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-zinc-900">Live Web Preview</h3>
            <p className="text-sm text-zinc-500">{theme.name}</p>
          </div>
          <div className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs text-zinc-600">
            Desktop view
          </div>
        </div>

        <div className="overflow-hidden rounded-[28px] border" style={{ backgroundColor: bgColor, borderColor }}>
          <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: `1px solid ${borderColor}` }}>
            <div className="text-xl font-black tracking-tight" style={{ color: textPrimary }}>NIKE STYLE</div>
            <div className="hidden gap-6 text-sm md:flex" style={{ color: textSecondary }}>
              <span>Men</span>
              <span>Women</span>
              <span>New</span>
              <span>Sale</span>
            </div>
          </div>

          <div className="grid gap-6 p-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="flex flex-col justify-center">
              <div className="mb-3 text-sm font-semibold uppercase tracking-[0.3em]" style={{ color: textSecondary }}>
                New Collection
              </div>
              <h2 className="text-4xl font-black leading-tight" style={{ color: textPrimary }}>
                Sport shoes that move with you.
              </h2>
              <p className="mt-4 max-w-lg text-base leading-7" style={{ color: textSecondary }}>
                Powerful visual layout for active products, promotions, and bold launches.
              </p>
              <div className="mt-6 flex gap-3">
                <button
                  className="rounded-full px-6 py-3 text-sm font-semibold shadow-sm"
                  style={{ backgroundColor: buttonColor, color: buttonTextColor }}
                >
                  Shop collection
                </button>
                <button className="rounded-full border px-6 py-3 text-sm font-semibold" style={{ borderColor, color: textPrimary }}>
                  View lookbook
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="rounded-3xl p-4" style={{ backgroundColor: cardBg, border: `1px solid ${borderColor}` }}>
                  <div className="mb-4 h-28 rounded-2xl bg-zinc-200" />
                  <div className="text-sm font-semibold" style={{ color: textPrimary }}>Air Motion {item}</div>
                  <div className="mt-1 text-sm" style={{ color: textSecondary }}>$199</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (theme.style === "luxury") {
    return (
      <div className="rounded-[32px] border border-zinc-200 bg-white p-4 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-zinc-900">Live Web Preview</h3>
            <p className="text-sm text-zinc-500">{theme.name}</p>
          </div>
          <div className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs text-zinc-600">
            Desktop view
          </div>
        </div>

        <div className="overflow-hidden rounded-[28px] border" style={{ backgroundColor: bgColor, borderColor }}>
          <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: `1px solid ${borderColor}` }}>
            <div className="text-lg font-semibold tracking-[0.25em]" style={{ color: textPrimary }}>LUXE STORE</div>
            <div className="hidden gap-6 text-sm md:flex" style={{ color: textSecondary }}>
              <span>Collections</span>
              <span>Jewelry</span>
              <span>Accessories</span>
            </div>
          </div>

          <div className="grid items-center gap-6 p-6 lg:grid-cols-[1fr_0.9fr]">
            <div className="h-[340px] rounded-[32px] bg-zinc-200" />
            <div>
              <div className="mb-3 text-sm uppercase tracking-[0.25em]" style={{ color: textSecondary }}>Curated Elegance</div>
              <h2 className="text-4xl font-semibold leading-tight" style={{ color: textPrimary }}>
                Premium products with a luxury-first presentation.
              </h2>
              <p className="mt-4 text-base leading-7" style={{ color: textSecondary }}>
                Soft spacing, refined typography, and an elevated layout for premium brands.
              </p>
              <button
                className="mt-6 rounded-full px-6 py-3 text-sm font-semibold shadow-sm"
                style={{ backgroundColor: buttonColor, color: buttonTextColor }}
              >
                Discover collection
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (theme.style === "modern") {
    return (
      <div className="rounded-[32px] border border-zinc-200 bg-white p-4 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-zinc-900">Live Web Preview</h3>
            <p className="text-sm text-zinc-500">{theme.name}</p>
          </div>
          <div className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs text-zinc-600">
            Desktop view
          </div>
        </div>

        <div className="overflow-hidden rounded-[28px] border" style={{ backgroundColor: bgColor, borderColor }}>
          <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: `1px solid ${borderColor}` }}>
            <div className="text-xl font-bold" style={{ color: textPrimary }}>Modern Shop</div>
            <div className="hidden gap-6 text-sm md:flex" style={{ color: textSecondary }}>
              <span>Home</span>
              <span>Catalog</span>
              <span>Pricing</span>
              <span>Contact</span>
            </div>
          </div>

          <div className="p-6">
            <div className="mb-5 rounded-[28px] p-8" style={{ backgroundColor: cardBg, border: `1px solid ${borderColor}` }}>
              <h2 className="max-w-xl text-4xl font-bold leading-tight" style={{ color: textPrimary }}>
                Build a clean and modern storefront experience.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7" style={{ color: textSecondary }}>
                Best for general stores, gadgets, and clean SaaS-inspired layouts.
              </p>
              <button
                className="mt-6 rounded-2xl px-6 py-3 text-sm font-semibold shadow-sm"
                style={{ backgroundColor: buttonColor, color: buttonTextColor }}
              >
                Start shopping
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[1, 2, 3].map((item) => (
                <div key={item} className="rounded-[24px] p-4" style={{ backgroundColor: cardBg, border: `1px solid ${borderColor}` }}>
                  <div className="mb-3 h-24 rounded-2xl bg-zinc-200" />
                  <div className="text-sm font-semibold" style={{ color: textPrimary }}>Product {item}</div>
                  <div className="mt-1 text-sm" style={{ color: textSecondary }}>Best seller</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[32px] border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-zinc-900">Live Web Preview</h3>
          <p className="text-sm text-zinc-500">{theme.name}</p>
        </div>
        <div className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs text-zinc-600">
          Desktop view
        </div>
      </div>

      <div className="overflow-hidden rounded-[28px] border" style={{ backgroundColor: bgColor, borderColor }}>
        <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: `1px solid ${borderColor}` }}>
          <div className="text-xl font-semibold" style={{ color: textPrimary }}>Minimal Store</div>
          <div className="hidden gap-6 text-sm md:flex" style={{ color: textSecondary }}>
            <span>Shop</span>
            <span>About</span>
            <span>Contact</span>
          </div>
        </div>

        <div className="grid gap-6 p-6 lg:grid-cols-[1fr_1fr]">
          <div>
            <h2 className="text-4xl font-semibold leading-tight" style={{ color: textPrimary }}>
              Simple layout focused on products and clarity.
            </h2>
            <p className="mt-4 text-base leading-7" style={{ color: textSecondary }}>
              Great for stores that want clean spacing, readable sections, and straightforward shopping flow.
            </p>
            <button
              className="mt-6 rounded-full px-6 py-3 text-sm font-semibold shadow-sm"
              style={{ backgroundColor: buttonColor, color: buttonTextColor }}
            >
              Browse products
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="rounded-[24px] p-4" style={{ backgroundColor: cardBg, border: `1px solid ${borderColor}` }}>
                <div className="mb-3 h-24 rounded-2xl bg-zinc-200" />
                <div className="text-sm font-semibold" style={{ color: textPrimary }}>Item {item}</div>
                <div className="mt-1 text-sm" style={{ color: textSecondary }}>$99</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DesignManagementPage() {
  const [selectedTheme, setSelectedTheme] = useState(THEMES[0].id);
  const [bgColor, setBgColor] = useState(THEMES[0].bgColor);
  const [buttonColor, setButtonColor] = useState(THEMES[0].buttonColor);

  const activeTheme = useMemo(() => {
    return THEMES.find((theme) => theme.id === selectedTheme) ?? THEMES[0];
  }, [selectedTheme]);

  const applyTheme = (theme: ThemeCard) => {
    setSelectedTheme(theme.id);
    setBgColor(theme.bgColor);
    setButtonColor(theme.buttonColor);
  };

  return (
    <div className="min-h-screen bg-[#f7f5f2]">
        <div className="flex flex-wrap items-center gap-3 border-b border-zinc-200">
        <h1 className="text-lg font-semibold text-zinc-900 m-3">Design Management</h1>
      </div>
      <div className="flex flex-col gap-3 mt-2 lg:flex-row lg:items-end lg:justify-end lg:px-7">
        

        <button className="rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm font-medium text-zinc-900 shadow-sm transition hover:bg-zinc-50">
          Save design
        </button>
      </div>

      <div className="mx-auto grid max-w-7xl gap-6 p-4 lg:grid-cols-5 lg:p-8">
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-[28px] border border-zinc-200 bg-white p-5 shadow-sm">
            <div className="mb-5">
              <h2 className="text-xl font-semibold text-zinc-900">Choose template</h2>
              <p className="mt-1 text-sm text-zinc-500">Pick a ready-made website look for your store</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {THEMES.map((theme) => (
                <ThemePreviewCard
                  key={theme.id}
                  theme={theme}
                  selected={selectedTheme === theme.id}
                  onSelect={() => applyTheme(theme)}
                />
              ))}
            </div>
          </div>

          <div className="rounded-[28px] border border-zinc-200 bg-white p-5 shadow-sm">
            <div className="mb-5">
              <h2 className="text-xl font-semibold text-zinc-900">Background color</h2>
              <p className="mt-1 text-sm text-zinc-500">Pick the main website background</p>
            </div>

            <div className="flex flex-wrap gap-3">
              {BG_COLORS.map((color) => (
                <ColorSwatch
                  key={color}
                  color={color}
                  selected={bgColor === color}
                  onClick={() => setBgColor(color)}
                />
              ))}
            </div>
          </div>

          <div className="rounded-[28px] border border-zinc-200 bg-white p-5 shadow-sm">
            <div className="mb-5">
              <h2 className="text-xl font-semibold text-zinc-900">Button color</h2>
              <p className="mt-1 text-sm text-zinc-500">Choose the main action color</p>
            </div>

            <div className="flex flex-wrap gap-3">
              {BUTTON_COLORS.map((color) => (
                <ColorSwatch
                  key={color}
                  color={color}
                  selected={buttonColor === color}
                  onClick={() => setButtonColor(color)}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="sticky top-6">
            <WebPreview theme={activeTheme} bgColor={bgColor} buttonColor={buttonColor} />
          </div>
        </div>
      </div>
    </div>
  );
}
