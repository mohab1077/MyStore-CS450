import { useMemo, useState } from "react";

type FilterKey = "7d" | "1m" | "3m" | "6m" | "1y";

type Point = {
  label: string;
  sales: number;
};

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "7d", label: "آخر أسبوع" },
  { key: "1m", label: "آخر شهر" },
  { key: "3m", label: "آخر 3 شهور" },
  { key: "6m", label: "آخر 6 شهور" },
  { key: "1y", label: "آخر سنة" },
];

const DATA: Record<FilterKey, Point[]> = {
  "7d": [
    { label: "Jan 17", sales: 40 },
    { label: "Jan 18", sales: 15 },
    { label: "Jan 19", sales: 60 },
    { label: "Jan 20", sales: 25 },
    { label: "Jan 21", sales: 120 },
    { label: "Jan 22", sales: 1500 },
    { label: "Jan 23", sales: 90 },
  ],
  "1m": [
    { label: "W1", sales: 220 },
    { label: "W2", sales: 340 },
    { label: "W3", sales: 280 },
    { label: "W4", sales: 410 },
  ],
  "3m": [
    { label: "Nov", sales: 820 },
    { label: "Dec", sales: 1160 },
    { label: "Jan", sales: 980 },
  ],
  "6m": [
    { label: "Aug", sales: 540 },
    { label: "Sep", sales: 710 },
    { label: "Oct", sales: 660 },
    { label: "Nov", sales: 820 },
    { label: "Dec", sales: 1160 },
    { label: "Jan", sales: 980 },
  ],
  "1y": [
    { label: "Feb", sales: 700 },
    { label: "Mar", sales: 860 },
    { label: "Apr", sales: 790 },
    { label: "May", sales: 940 },
    { label: "Jun", sales: 1010 },
    { label: "Jul", sales: 920 },
    { label: "Aug", sales: 1080 },
    { label: "Sep", sales: 1160 },
    { label: "Oct", sales: 1220 },
    { label: "Nov", sales: 1310 },
    { label: "Dec", sales: 1700 },
    { label: "Jan", sales: 1390 },
  ],
};

function Metric({ value, label }: { value: number; label: string }) {
  return (
    <div>
      <div className="text-2xl font-bold text-zinc-900">${value}</div>
      <div className="mt-1 text-sm text-zinc-500">{label}</div>
    </div>
  );
}

function LegendDot({ className = "bg-violet-700" }: { className?: string }) {
  return <span className={`inline-block h-3 w-3 rounded-full ${className}`} />;
}

export default function ActivityInsightsChart() {
  const [filter, setFilter] = useState<FilterKey>("7d");
  const points = DATA[filter];

  const totalSales = useMemo(() => {
    return points.reduce((acc, point) => acc + point.sales, 0);
  }, [points]);

  const maxValue = useMemo(() => {
    const values = points.map((p) => p.sales);
    const highest = Math.max(...values, 0);

    if (highest <= 25) return 25;
    if (highest <= 50) return 50;
    if (highest <= 75) return 75;
    if (highest <= 100) return 100;
    if (highest <= 200) return 200;
    if (highest <= 500) return 500;
    if (highest <= 1000) return 1000;
    if (highest <= 1500) return 1500;
    return Math.ceil(highest / 100) * 100;
  }, [points]);

  const yTicks = useMemo(() => {
    const step =
      maxValue <= 25
        ? 5
        : maxValue <= 100
          ? 10
          : maxValue <= 200
            ? 25
            : maxValue <= 500
              ? 50
              : 100;

    const ticks: number[] = [];
    for (let value = 0; value <= maxValue; value += step) {
      ticks.push(value);
    }
    if (ticks[ticks.length - 1] !== maxValue) ticks.push(maxValue);
    return ticks;
  }, [maxValue]);

  return (
    <div className="min-h-screen bg-[#f7f5f2]">
        <div className="flex flex-wrap items-center gap-3 border-b border-zinc-200">
        <h1 className="text-lg font-semibold text-zinc-900 m-3">Analysis</h1>
      </div>
      <div className="flex flex-col gap-3  px-5 py-5   lg:px-7  ">
       
      
        <div className="flex   gap-3 justify-between ">
          <Metric value={totalSales} label="Total sales" />

          <div className="flex flex-wrap items-center gap-2 rounded-full border border-zinc-300 bg-white p-1 shadow-sm">
            {FILTERS.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setFilter(item.key)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  filter === item.key ? "bg-zinc-900 text-white" : "text-zinc-700 hover:bg-zinc-100"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
         
        </div>
        
      </div>

      <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
        

        <div className="rounded-[28px] border border-zinc-200 bg-white p-4 shadow-sm lg:p-6">
          <div className="relative h-[460px] w-full overflow-hidden">
            <div className="absolute bottom-12 left-12 right-4 top-6">
              {yTicks.map((tick) => {
                const bottom = `${(tick / maxValue) * 100}%`;
                return (
                  <div key={tick} className="absolute left-0 right-0" style={{ bottom }}>
                    <div className="absolute -left-12 -translate-y-1/2 text-sm text-zinc-400">
                      {tick}
                    </div>
                    <div className="border-t border-zinc-200" />
                  </div>
                );
              })}
            </div>

            <div className="absolute bottom-12 left-12 right-4 flex items-end gap-4">
              {points.map((point) => (
                <div key={point.label} className="flex flex-1 flex-col items-center gap-4">
                  <div className="relative flex h-[330px] w-full items-end justify-center">
                    <div
                      className="absolute bottom-0 left-1/2 w-[2px] -translate-x-1/2 bg-violet-400/50"
                      style={{ height: `${(point.sales / maxValue) * 100}%` }}
                    />

                    <div
                      className="relative z-10 w-10 rounded-t-md bg-violet-700 lg:w-14"
                      style={{ height: `${(point.sales / maxValue) * 100}%` }}
                      title={`Sales: $${point.sales}`}
                    />
                  </div>

                  <div className="text-sm font-medium text-zinc-700">${point.sales}</div>
                  <div className="text-sm text-zinc-500">{point.label}</div>
                </div>
              ))}
            </div>
          </div>

          
        </div>
      </div>
    </div>
  );
}
