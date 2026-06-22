import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Image,
} from "react-native";
import Toast from "react-native-toast-message";

import { router } from "expo-router";
import { useAuth } from "../../../contexts/AuthProvider";

type MoreItemProps = {
  icon: string;
  title: string;
  subtitle: string;
  danger?: boolean;
  onPress: () => void;
};

function MoreItem({
  icon,
  title,
  subtitle,
  danger,
  onPress,
}: MoreItemProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={styles.item}
    >
      <View style={[styles.iconBox, danger && styles.dangerIconBox]}>
        <Text style={styles.icon}>{icon}</Text>
      </View>

      <View style={styles.itemContent}>
        <Text style={[styles.itemTitle, danger && styles.dangerText]}>
          {title}
        </Text>
        <Text style={styles.itemSubtitle}>{subtitle}</Text>
      </View>

      <Text style={styles.arrow}>›</Text>
    </TouchableOpacity>
  );
}

const API_URL = process.env.EXPO_PUBLIC_API_URL;

const getImageUrl = (url?: string) => {
  if (!url) return "https://placehold.co/200x200?text=No+Image";
  return url.replace("http://localhost:5001", API_URL || "");
};

export default function MorePage() {
  const { logout, logo, storeName, websiteId } = useAuth();

  const handleLogout = () => {
    logout();

    Toast.show({
      type: "success",
      text1: "Logged out",
    });

    router.replace("/");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.storeCard}>
          <Image
            source={{ uri: getImageUrl(logo!) }}
            style={styles.storeLogo}
          />

          <View style={styles.storeInfo}>
            <Text numberOfLines={1} style={styles.storeName}>
              {storeName || "No store selected"}
            </Text>

            <Text numberOfLines={1} style={styles.storeWebsite}>
              {websiteId || ""}
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Store Management</Text>

          <MoreItem
            icon="🎨"
            title="Design Management"
            subtitle="Customize your store appearance"
            onPress={() => {
             router.push("shop/others/design");
            }}
          />

          <MoreItem
            icon="🏷️"
            title="Offers and Discount"
            subtitle="Manage discounts and store offers"
            onPress={() => {
              router.push("shop/others/copon");
            }}
          />

          <MoreItem
            icon="💳"
            title="Payments"
            subtitle="Manage payment methods and requests"
            onPress={() => {
              router.push("shop/others/payments");
            }}
          />

          <MoreItem
            icon="👥"
            title="Customers"
            subtitle="View and manage store customers"
            onPress={() => {
               router.push("shop/others/customer");
            }}
          />

          <MoreItem
            icon="📊"
            title="Analysis"
            subtitle="View store performance and insights"
            onPress={() => {
              router.push("shop/others/analysis");
            }}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Store Settings</Text>

          <MoreItem
            icon="🏪"
            title="Switch Shop"
            subtitle="Select another store to manage"
            onPress={() => {
              router.replace("trader/selectshop");
            }}
          />

          <MoreItem
            icon="➕"
            title="Create New Shop"
            subtitle="Add another store to your account"
            onPress={() => {
              router.push("shop/others/createshop");
            }}
          />

          <MoreItem
            icon="ℹ️"
            title="Shop Information"
            subtitle="Edit store information and details"
            onPress={() => {
              router.push("shop/others/shopinfo");
            }}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account Settings</Text>

          <MoreItem
            icon="👤"
            title="Account Information"
            subtitle="Edit your personal account details"
            onPress={() => {
               router.push("shop/others/traderinfo");
            }}
          />

          <MoreItem
            icon="🔐"
            title="Change Password"
            subtitle="Update your account password"
            onPress={() => {
              router.push("shop/others/changepass");
            }}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Other</Text>

          <MoreItem
            icon="🚪"
            title="Log Out"
            subtitle="Sign out from your current account"
            danger
            onPress={handleLogout}
          />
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
        textAlign: "right",
    },

    subtitle: {
        marginTop: 6,
        fontSize: 14,
        color: "#71717a",
        textAlign: "right",
        lineHeight: 22,
    },






    storeHint: {
        marginTop: 8,
        color: "#d4d4d8",
        fontSize: 13,
        fontWeight: "600",
        textAlign: "right",
        lineHeight: 20,
    },

    section: {
        marginHorizontal: 14,
        marginBottom: 18,
    },

    sectionTitle: {
        marginBottom: 10,
        fontSize: 15,
        fontWeight: "900",
        color: "#3f3f46",
        textAlign: "right",
    },

    item: {
        backgroundColor: "#ffffff",
        borderRadius: 22,
        padding: 14,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: "#eeeeee",
        flexDirection: "row-reverse",
        alignItems: "center",
        gap: 12,
    },

    iconBox: {
        width: 46,
        height: 46,
        borderRadius: 16,
        backgroundColor: "#f4f4f5",
        justifyContent: "center",
        alignItems: "center",
    },

    dangerIconBox: {
        backgroundColor: "#fff1f2",
    },

    icon: {
        fontSize: 22,
    },

    itemContent: {
        flex: 1,
    },

    itemTitle: {
        fontSize: 15,
        fontWeight: "900",
        color: "#18181b",
        textAlign: "right",
    },

    itemSubtitle: {
        marginTop: 4,
        fontSize: 12,
        color: "#71717a",
        fontWeight: "600",
        textAlign: "right",
    },

    dangerText: {
        color: "#dc2626",
    },

    arrow: {
        fontSize: 26,
        color: "#a1a1aa",
    },
    storeCard: {
  marginHorizontal: 14,
  marginBottom: 18,
  backgroundColor: "#18181b",
  borderRadius: 24,
  padding: 18,

  flexDirection: "row",
  alignItems: "center",
},

storeLogo: {
  width: 68,
  height: 68,
  borderRadius: 18,
  backgroundColor: "#3f3f46",
},

storeInfo: {
  flex: 1,
  marginLeft: 14,
},

cardLabel: {
  color: "#a1a1aa",
  fontSize: 12,
  fontWeight: "700",
},

storeName: {
  marginTop: 4,
  color: "#ffffff",
  fontSize: 22,
  fontWeight: "900",
},

storeWebsite: {
  marginTop: 4,
  color: "#d4d4d8",
  fontSize: 13,
},
});
