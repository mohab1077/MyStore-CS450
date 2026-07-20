import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../../../contexts/AuthProvider";
import { useGetTraderHistorySells } from "../hooks/useGetTraderHistorySells";

type FilterKey = "7d" | "1m" | "3m" | "6m" | "1y";

type Point = {
  label: string;
  sales: number;
  ordersCount: number;
};

type DateRangePoint = {
  label: string;
  startDate: string;
  endDate: string;
};

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "7d", label: "Last 7 Days" },
  { key: "1m", label: "Last Month" },
  { key: "3m", label: "Last 3 Months" },
  { key: "6m", label: "Last 6 Months" },
  { key: "1y", label: "Last Year" },
];

function Metric({ value, label }: { value: number; label: string }) {
  return (
    <div>
      <div className="text-2xl font-bold text-zinc-900">
        {formatNumber(value)} LYD
      </div>
      <div className="mt-1 text-sm text-zinc-500">{label}</div>
    </div>
  );
}

function OrdersMetric({ value, label }: { value: number; label: string }) {
  return (
    <div>
      <div className="text-2xl font-bold text-zinc-900">
        {formatNumber(value)}
      </div>
      <div className="mt-1 text-sm text-zinc-500">{label}</div>
    </div>
  );
}

function formatNumber(value: number) {
  if (value >= 1000000) {
    const formatted = value / 1000000;
    return `${Number.isInteger(formatted) ? formatted : formatted.toFixed(1)}M`;
  }

  if (value >= 1000) {
    const formatted = value / 1000;
    return `${Number.isInteger(formatted) ? formatted : formatted.toFixed(1)}K`;
  }

  return value.toString();
}

function formatDateForApi(date: Date) {
  return date.toISOString();
}

function getMonthLabel(date: Date) {
  return date.toLocaleDateString("en-US", {
    month: "short",
  });
}

function getDayLabel(date: Date) {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

function startOfDay(date: Date) {
  const copy = new Date(date);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

function endOfDay(date: Date) {
  const copy = new Date(date);
  copy.setHours(23, 59, 59, 999);
  return copy;
}

function startOfMonth(date: Date) {
  const copy = new Date(date.getFullYear(), date.getMonth(), 1);
  copy.setHours(0, 0, 0, 0);
  return copy;
}

function endOfMonth(date: Date) {
  const copy = new Date(date.getFullYear(), date.getMonth() + 1, 0);
  copy.setHours(23, 59, 59, 999);
  return copy;
}

function getDynamicRanges(filter: FilterKey): DateRangePoint[] {
  const today = new Date();

  if (filter === "7d") {
    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date(today);
      date.setDate(today.getDate() - (6 - index));

      return {
        label: getDayLabel(date),
        startDate: formatDateForApi(startOfDay(date)),
        endDate: formatDateForApi(endOfDay(date)),
      };
    });
  }

  if (filter === "1m") {
    return Array.from({ length: 4 }, (_, index) => {
      const end = new Date(today);
      end.setDate(today.getDate() - (3 - index) * 7);

      const start = new Date(end);
      start.setDate(end.getDate() - 6);

      return {
        label: `W${index + 1}`,
        startDate: formatDateForApi(startOfDay(start)),
        endDate: formatDateForApi(endOfDay(end)),
      };
    });
  }

  if (filter === "3m") {
    return Array.from({ length: 3 }, (_, index) => {
      const date = new Date(today.getFullYear(), today.getMonth() - (2 - index), 1);

      return {
        label: getMonthLabel(date),
        startDate: formatDateForApi(startOfMonth(date)),
        endDate: formatDateForApi(endOfMonth(date)),
      };
    });
  }

  if (filter === "6m") {
    return Array.from({ length: 6 }, (_, index) => {
      const date = new Date(today.getFullYear(), today.getMonth() - (5 - index), 1);

      return {
        label: getMonthLabel(date),
        startDate: formatDateForApi(startOfMonth(date)),
        endDate: formatDateForApi(endOfMonth(date)),
      };
    });
  }

  return Array.from({ length: 12 }, (_, index) => {
    const date = new Date(today.getFullYear(), today.getMonth() - (11 - index), 1);

    return {
      label: getMonthLabel(date),
      startDate: formatDateForApi(startOfMonth(date)),
      endDate: formatDateForApi(endOfMonth(date)),
    };
  });
}

export default function ActivityInsightsChart() {
  const { storeID } = useAuth();

  const [filter, setFilter] = useState<FilterKey>("7d");
  const [points, setPoints] = useState<Point[]>([]);
  const [loading, setLoading] = useState(false);

  const { mutateAsync } = useGetTraderHistorySells();

  useEffect(() => {
    if (!storeID) return;

    let ignore = false;

    async function loadChartData() {
      try {
        setLoading(true);

        const ranges = getDynamicRanges(filter);

        const results = await Promise.all(
          ranges.map(async (range) => {
            const res = await mutateAsync({
              storeId: storeID!,
              startDate: range.startDate,
              endDate: range.endDate,
            });

            return {
              label: range.label,
              sales: res?.totalSales ?? 0,
              ordersCount: res?.ordersCount ?? 0,
            };
          })
        );

        if (!ignore) {
          setPoints(results);
        }
      } catch (error: any) {
        toast.error(error?.response?.data || "Failed to load analysis");

        if (!ignore) {
          setPoints([]);
        }

        console.log("History sells error:", error);
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadChartData();

    return () => {
      ignore = true;
    };
  }, [storeID, filter, mutateAsync]);

  const totalSales = useMemo(() => {
    return points.reduce((acc, point) => acc + point.sales, 0);
  }, [points]);

  const ordersCount = useMemo(() => {
    return points.reduce((acc, point) => acc + point.ordersCount, 0);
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

    return Math.ceil(highest / 1000) * 1000;
  }, [points]);

  const yTicks = useMemo(() => {
    const ticksCount = 5;
    const step = maxValue / ticksCount;

    return Array.from({ length: ticksCount + 1 }, (_, index) =>
      Math.round(index * step)
    );
  }, [maxValue]);

  if (!storeID) {
    return (
      <div className="min-h-screen bg-[#f7f5f2]">
        <div className="flex flex-wrap items-center gap-3 border-b border-zinc-200">
          <h1 className="m-3 text-lg font-semibold text-zinc-900">Analysis</h1>
        </div>

        <div className="p-5 text-sm text-zinc-600">No store selected</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f7f5f2]">
      <div className="flex flex-wrap items-center gap-3 border-b border-zinc-200">
        <h1 className="m-3 text-lg font-semibold text-zinc-900">Analysis</h1>
      </div>

      <div className="flex flex-col gap-3 px-5 py-5 lg:px-7">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-8">
            <Metric value={totalSales} label="Total sales" />
            <OrdersMetric value={ordersCount} label="Orders count" />
          </div>

          <div className="flex flex-wrap items-center gap-2 rounded-full border border-zinc-300 bg-white p-1 shadow-sm">
            {FILTERS.map((item) => (
              <button
                key={item.key}
                type="button"
                disabled={loading}
                onClick={() => setFilter(item.key)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-60 ${filter === item.key
                    ? "bg-zinc-900 text-white"
                    : "text-zinc-700 hover:bg-zinc-100"
                  }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        {loading && (
          <div className="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-sm text-zinc-500">
            Loading analysis...
          </div>
        )}
      </div>

      <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
        <div className="rounded-[28px] border border-zinc-200 bg-white p-4 shadow-sm lg:p-6">
          <div className="relative h-[500px] w-full overflow-hidden">
            <div className="absolute bottom-28 left-12 right-4 top-6">
              {yTicks.map((tick) => {
                const bottom = `${(tick / maxValue) * 100}%`;

                return (
                  <div
                    key={tick}
                    className="absolute left-0 right-0"
                    style={{ bottom }}
                  >
                    <div className="absolute -left-12 -translate-y-1/2 text-sm text-zinc-400">
                      {formatNumber(tick)}
                    </div>

                    <div className="border-t border-zinc-200" />
                  </div>
                );
              })}
            </div>

            <div className="absolute bottom-28 left-12 right-4 flex h-[330px] items-end gap-4">
              {points.length === 0 && !loading ? (
                <div className="flex h-full w-full items-center justify-center text-sm text-zinc-500">
                  No sales data
                </div>
              ) : (
                points.map((point) => {
                  const height = `${(point.sales / maxValue) * 100}%`;

                  return (
                    <div
                      key={point.label}
                      className="flex h-full flex-1 items-end justify-center"
                    >
                      <div className="relative h-full w-full">
                        <div
                          className="absolute bottom-0 left-1/2 w-[2px] -translate-x-1/2 bg-violet-400/50"
                          style={{ height }}
                        />

                        <div
                          className="absolute bottom-0 left-1/2 z-10 w-10 -translate-x-1/2 rounded-t-md bg-violet-700 lg:w-14"
                          style={{ height }}
                          title={`Sales: ${point.sales} LYD`}
                        />

                        <div
                          className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-sm font-medium text-zinc-700"
                          style={{ bottom: `calc(${height} + 8px)` }}
                        >
                         {formatNumber(point.sales)} LYD
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="absolute bottom-10 left-12 right-4 flex gap-4 border-t border-zinc-300 pt-3">
              {points.map((point) => (
                <div
                  key={point.label}
                  className="flex-1 text-center text-sm text-zinc-500"
                >
                  {point.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}