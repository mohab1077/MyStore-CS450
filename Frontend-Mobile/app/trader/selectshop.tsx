import { useEffect, useMemo, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { useAuth } from "../../contexts/AuthProvider";
import { useGetMyShops } from "../../features/shop/hooks/useGetMyShops";
import { router } from "expo-router";


type Shop = {
  _id: string;
  ShopName: string;
  logo: string;
  Status: string;
  websiteId?: string;
};

function ShopCard({
  shop,
  selected,
  onSelect,
}: {
  shop: Shop;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <TouchableOpacity
      onPress={onSelect}
      activeOpacity={0.8}
      style={[styles.shopCard, selected && styles.shopCardSelected]}
    >
      <Image source={{ uri: getImageUrl(shop.logo) }} style={styles.shopLogo} />

      <View style={styles.shopInfo}>
        <Text numberOfLines={1} style={styles.shopName}>
          {shop.ShopName}
        </Text>

        <Text style={styles.shopStatus}>{shop.Status}</Text>
      </View>

      {selected && (
        <View style={styles.selectedBadge}>
          <Text style={styles.selectedBadgeText}>Selected</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const getImageUrl = (url?: string) => {
  const API_URL = process.env.EXPO_PUBLIC_API_URL;
  if (!url) return "";

  return url.replace("http://localhost:5001", API_URL || "");
};

export default function SelectShop() {
  const { setStoreID, setShopInfo } = useAuth();

  const [shops, setShops] = useState<Shop[]>([]);
  const [selected, setSelected] = useState("");
  const [selectShop, setSelectShop] = useState<Shop>();

  const { data, isLoading, error } = useGetMyShops();

  useEffect(() => {
    if (data) {
      setShops(data);

      if (data.length === 0) {
        router.replace("/createshop");
      }
    }
  }, [data]);

  const current = useMemo(
    () => shops.find((shop) => shop._id === selected),
    [shops, selected]
  );

  const handleContinue = () => {
    if (!selected) return;

    setStoreID(selected);

    setShopInfo(
      selectShop?.ShopName || "",
      selectShop?.websiteId || "",
      selectShop?.logo || ""
    );

    router.replace("/shop/products");
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.centerScreen}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>Loading stores...</Text>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.centerScreen}>
        <Text style={styles.errorText}>Error loading stores</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.card}>
          <View style={styles.header}>
            <Text style={styles.title}>Select Store</Text>
            <Text style={styles.subtitle}>Choose one store to continue.</Text>
          </View>

          <View style={styles.list}>
            {shops.map((shop) => (
              <ShopCard
                key={shop._id}
                shop={shop}
                selected={selected === shop._id}
                onSelect={() => {
                  setSelected(shop._id);
                  setSelectShop(shop);
                }}
              />
            ))}
          </View>

          {current && (
            <View style={styles.selectedBox}>
              <Text style={styles.selectedTitle}>Selected store</Text>

              <View style={styles.selectedRow}>
                <Image source={{ uri: getImageUrl(current.logo) }} style={styles.shopLogo} />

                <View>
                  <Text style={styles.selectedName}>{current.ShopName}</Text>
                  <Text style={styles.shopStatus}>{current.Status}</Text>
                </View>
              </View>
            </View>
          )}

          <TouchableOpacity
            disabled={!selected}
            onPress={handleContinue}
            activeOpacity={0.85}
            style={[
              styles.continueButton,
              !selected && styles.continueButtonDisabled,
            ]}
          >
            <Text
              style={[
                styles.continueText,
                !selected && styles.continueTextDisabled,
              ]}
            >
              Continue
            </Text>
          </TouchableOpacity>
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

  content: {
    padding: 18,
    paddingBottom: 35,
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 28,
    padding: 18,
    borderWidth: 1,
    borderColor: "#e4e4e7",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },

  header: {
    marginBottom: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "900",
    color: "#18181b",
  },

  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: "#71717a",
  },

  list: {
    gap: 12,
  },

  shopCard: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderWidth: 1,
    borderColor: "#e4e4e7",
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 12,
  },

  shopCardSelected: {
    borderColor: "#18181b",
    backgroundColor: "#fafafa",
  },

  shopLogo: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: "#e4e4e7",
  },

  shopInfo: {
    flex: 1,
  },

  shopName: {
    fontSize: 15,
    fontWeight: "800",
    color: "#18181b",
  },

  shopStatus: {
    marginTop: 4,
    fontSize: 12,
    color: "#71717a",
  },

  selectedBadge: {
    backgroundColor: "#18181b",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },

  selectedBadgeText: {
    color: "#ffffff",
    fontSize: 11,
    fontWeight: "800",
  },

  selectedBox: {
    marginTop: 20,
    borderWidth: 1,
    borderColor: "#e4e4e7",
    backgroundColor: "#fafafa",
    borderRadius: 20,
    padding: 14,
  },

  selectedTitle: {
    marginBottom: 10,
    fontSize: 14,
    fontWeight: "800",
    color: "#3f3f46",
  },

  selectedRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },

  selectedName: {
    fontSize: 15,
    fontWeight: "800",
    color: "#18181b",
  },

  continueButton: {
    marginTop: 20,
    height: 54,
    borderRadius: 16,
    backgroundColor: "#18181b",
    justifyContent: "center",
    alignItems: "center",
  },

  continueButtonDisabled: {
    backgroundColor: "#e4e4e7",
  },

  continueText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "900",
  },

  continueTextDisabled: {
    color: "#a1a1aa",
  },

  centerScreen: {
    flex: 1,
    backgroundColor: "#f7f5f2",
    justifyContent: "center",
    alignItems: "center",
  },

  loadingText: {
    marginTop: 12,
    color: "#71717a",
    fontWeight: "600",
  },

  errorText: {
    color: "#dc2626",
    fontWeight: "800",
  },
});