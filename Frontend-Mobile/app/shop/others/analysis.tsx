import { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
  Dimensions,
} from "react-native";
import Toast from "react-native-toast-message";
import { BarChart } from "react-native-chart-kit";

import { useAuth } from "../../../contexts/AuthProvider";
import { useGetTraderHistorySells } from "../../../features/orders/hooks/useGetTraderHistorySells";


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
  { key: "7d", label: "7D" },
  { key: "1m", label: "1M" },
  { key: "3m", label: "3M" },
  { key: "6m", label: "6M" },
  { key: "1y", label: "1Y" },
];

const screenWidth = Dimensions.get("window").width;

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
      const date = new Date(
        today.getFullYear(),
        today.getMonth() - (2 - index),
        1
      );

      return {
        label: getMonthLabel(date),
        startDate: formatDateForApi(startOfMonth(date)),
        endDate: formatDateForApi(endOfMonth(date)),
      };
    });
  }

  if (filter === "6m") {
    return Array.from({ length: 6 }, (_, index) => {
      const date = new Date(
        today.getFullYear(),
        today.getMonth() - (5 - index),
        1
      );

      return {
        label: getMonthLabel(date),
        startDate: formatDateForApi(startOfMonth(date)),
        endDate: formatDateForApi(endOfMonth(date)),
      };
    });
  }

  return Array.from({ length: 12 }, (_, index) => {
    const date = new Date(
      today.getFullYear(),
      today.getMonth() - (11 - index),
      1
    );

    return {
      label: getMonthLabel(date),
      startDate: formatDateForApi(startOfMonth(date)),
      endDate: formatDateForApi(endOfMonth(date)),
    };
  });
}

function MetricCard({
  value,
  label,
  prefix = "",
}: {
  value: number;
  label: string;
  prefix?: string;
}) {
  return (
    <View style={styles.metricCard}>
      <Text style={styles.metricValue}>
        {prefix}
        {formatNumber(value)}
      </Text>
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
  );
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
        Toast.show({
          type: "error",
          text1: "Analysis Error",
          text2: error?.response?.data || "Failed to load analysis",
        });

        if (!ignore) {
          setPoints([]);
        }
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
  }, [storeID, filter]);

  const totalSales = useMemo(() => {
    return points.reduce((acc, point) => acc + point.sales, 0);
  }, [points]);

  const ordersCount = useMemo(() => {
    return points.reduce((acc, point) => acc + point.ordersCount, 0);
  }, [points]);

  const chartData = {
    labels: points.map((point) => point.label),
    datasets: [
      {
        data: points.map((point) => point.sales),
      },
    ],
  };

  if (!storeID) {
    return (
      <SafeAreaView style={styles.centerScreen}>
        <Text style={styles.errorText}>No store selected</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Analysis</Text>
          <Text style={styles.subtitle}>
            Track sales and paid orders over time.
          </Text>
        </View>

        <View style={styles.content}>
          <View style={styles.metricsRow}>
            <MetricCard value={totalSales} label="Total Sales" prefix="$" />
            <MetricCard value={ordersCount} label="Orders Count" />
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.filtersScroll}
          >
            <View style={styles.filters}>
              {FILTERS.map((item) => (
                <TouchableOpacity
                  key={item.key}
                  disabled={loading}
                  onPress={() => setFilter(item.key)}
                  style={[
                    styles.filterChip,
                    filter === item.key && styles.filterChipActive,
                    loading && styles.filterChipDisabled,
                  ]}
                >
                  <Text
                    style={[
                      styles.filterText,
                      filter === item.key && styles.filterTextActive,
                    ]}
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          {loading && (
            <View style={styles.loadingCard}>
              <ActivityIndicator />
              <Text style={styles.loadingText}>Loading analysis...</Text>
            </View>
          )}

          <View style={styles.chartCard}>
            <View style={styles.chartHeader}>
              <Text style={styles.chartTitle}>Sales Chart</Text>
              <Text style={styles.chartSubtitle}>Based on paid orders</Text>
            </View>

            {points.length === 0 && !loading ? (
              <View style={styles.emptyBox}>
                <Text style={styles.emptyText}>No sales data</Text>
              </View>
            ) : (
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <BarChart
                  data={chartData}
                  width={Math.max(screenWidth - 40, points.length * 70)}
                  height={270}
                  fromZero
                  showValuesOnTopOfBars
                  yAxisLabel="$"
                  yAxisSuffix=""
                  chartConfig={{
                    backgroundGradientFrom: "#ffffff",
                    backgroundGradientTo: "#ffffff",
                    decimalPlaces: 0,
                    color: () => "#18181b",
                    labelColor: () => "#71717a",
                    propsForBackgroundLines: {
                      stroke: "#e4e4e7",
                    },
                  }}
                  style={styles.chart}
                />
              </ScrollView>
            )}
          </View>

          <View style={styles.summaryCard}>
            <Text style={styles.summaryTitle}>Summary</Text>

            <Text style={styles.summaryText}>
              Total sales for this period are ${formatNumber(totalSales)} across{" "}
              {formatNumber(ordersCount)} paid orders.
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f7f5f2",
  },

  header: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 16,
  },

  title: {
    fontSize: 32,
    fontWeight: "900",
    color: "#18181b",
  },

  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: "#71717a",
    lineHeight: 22,
  },

  content: {
    paddingHorizontal: 14,
    paddingBottom: 30,
    gap: 14,
  },

  metricsRow: {
    flexDirection: "row",
    gap: 12,
  },

  metricCard: {
    flex: 1,
    backgroundColor: "#18181b",
    borderRadius: 24,
    padding: 18,
  },

  metricValue: {
    fontSize: 25,
    fontWeight: "900",
    color: "#ffffff",
  },

  metricLabel: {
    marginTop: 6,
    fontSize: 12,
    color: "#d4d4d8",
    fontWeight: "700",
  },

  filtersScroll: {
    marginTop: 2,
  },

  filters: {
    flexDirection: "row",
    gap: 8,
  },

  filterChip: {
    height: 42,
    paddingHorizontal: 18,
    borderRadius: 999,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e4e4e7",
    justifyContent: "center",
    alignItems: "center",
  },

  filterChipActive: {
    backgroundColor: "#18181b",
    borderColor: "#18181b",
  },

  filterChipDisabled: {
    opacity: 0.6,
  },

  filterText: {
    fontSize: 13,
    fontWeight: "900",
    color: "#52525b",
  },

  filterTextActive: {
    color: "#ffffff",
  },

  loadingCard: {
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
    borderColor: "#eeeeee",
  },

  loadingText: {
    color: "#71717a",
    fontWeight: "700",
  },

  chartCard: {
    backgroundColor: "#ffffff",
    borderRadius: 26,
    padding: 14,
    borderWidth: 1,
    borderColor: "#eeeeee",
  },

  chartHeader: {
    marginBottom: 12,
  },

  chartTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: "#18181b",
  },

  chartSubtitle: {
    marginTop: 4,
    fontSize: 13,
    color: "#71717a",
    fontWeight: "600",
  },

  chart: {
    borderRadius: 22,
  },

  emptyBox: {
    height: 240,
    justifyContent: "center",
    alignItems: "center",
  },

  emptyText: {
    color: "#71717a",
    fontWeight: "800",
  },

  summaryCard: {
    backgroundColor: "#ffffff",
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: "#eeeeee",
  },

  summaryTitle: {
    fontSize: 17,
    fontWeight: "900",
    color: "#18181b",
  },

  summaryText: {
    marginTop: 8,
    fontSize: 14,
    color: "#52525b",
    lineHeight: 22,
    fontWeight: "600",
  },

  centerScreen: {
    flex: 1,
    backgroundColor: "#f7f5f2",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  errorText: {
    color: "#dc2626",
    fontWeight: "900",
    textAlign: "center",
  },
});