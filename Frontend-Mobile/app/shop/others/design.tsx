import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import Toast from "react-native-toast-message";
import { useGetTheme } from "../../../features/shop/hooks/useGetTheme";
import { useUpdateTheme } from "../../../features/shop/hooks/useUpdateTheme";
import { useAuth } from "../../../contexts/AuthProvider";



const BASE_BG = ["#f5f5f5", "#ffffff", "#eff6ff", "#111827"];
const BASE_BTN = ["#111111", "#2563eb", "#059669", "#dc2626", "#ffffff"];

function ColorSwatch({
  color,
  selected,
  onPress,
}: {
  color: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.swatch,
        { backgroundColor: color },
        selected && styles.swatchSelected,
      ]}
    />
  );
}

function ColorCard({
  title,
  subtitle,
  colors,
  value,
  onChange,
  onAdd,
  placeholder,
}: {
  title: string;
  subtitle: string;
  colors: string[];
  value: string;
  onChange: (value: string) => void;
  onAdd: () => void;
  placeholder: string;
}) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardSubtitle}>{subtitle}</Text>

      <View style={styles.swatches}>
        {colors.map((color) => (
          <ColorSwatch
            key={color}
            color={color}
            selected={value === color}
            onPress={() => onChange(color)}
          />
        ))}
      </View>

      <View style={styles.inputRow}>
        <TextInput
          value={value}
          onChangeText={onChange}
          placeholder={placeholder}
          autoCapitalize="none"
          style={styles.input}
        />

        <TouchableOpacity onPress={onAdd} style={styles.addButton}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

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
      Toast.show({
        type: "error",
        text1: "No store selected",
      });
      return;
    }

    if (!bgHex.trim()) {
      Toast.show({
        type: "error",
        text1: "Background colour is required",
      });
      return;
    }

    if (!btnHex.trim()) {
      Toast.show({
        type: "error",
        text1: "Button colour is required",
      });
      return;
    }

    updateTheme(
      {
        storeId: storeID,
        bgColor: bgHex,
        btColor: btnHex,
      },
      {
        onSuccess: (data: any) => {
          Toast.show({
            type: "success",
            text1: "Success",
            text2: data || "Theme updated successfully",
          });

          setDirty(false);
        },

        onError: (error: any) => {
          Toast.show({
            type: "error",
            text1: "Update Failed",
            text2: error?.response?.data || "Failed to update theme",
          });
        },
      }
    );
  };

  if (!storeID) {
    return (
      <SafeAreaView style={styles.centerScreen}>
        <Text style={styles.errorText}>No store selected</Text>
      </SafeAreaView>
    );
  }

  if (isLoading) {
    return (
      <SafeAreaView style={styles.centerScreen}>
        <ActivityIndicator size="large" />
        <Text style={styles.loadingText}>Loading theme...</Text>
      </SafeAreaView>
    );
  }

  if (isError) {
    return (
      <SafeAreaView style={styles.centerScreen}>
        <Text style={styles.errorText}>Error loading theme</Text>
        <Text style={styles.loadingText}>
          {error instanceof Error ? error.message : "Unknown error"}
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
       <KeyboardAvoidingView
    style={{ flex: 1 }}
    behavior={Platform.OS === "ios" ? "padding" : "height"}
  >
      <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Text style={styles.title}>Design Management</Text>
          <Text style={styles.subtitle}>
            Customize your store theme colors.
          </Text>
        </View>

        <View style={styles.previewCard}>
          <View style={[styles.previewScreen, { backgroundColor: bgHex }]}>
            <Text
              style={[
                styles.previewTitle,
                { color: bgHex === "#111827" ? "#fff" : "#18181b" },
              ]}
            >
              Store Preview
            </Text>

            <TouchableOpacity
              style={[styles.previewButton, { backgroundColor: btnHex }]}
            >
              <Text
                style={[
                  styles.previewButtonText,
                  { color: btnHex === "#ffffff" ? "#18181b" : "#fff" },
                ]}
              >
                Sample Button
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.content}>
          <ColorCard
            title="Background colour"
            subtitle="Choose a colour or write any hex value."
            colors={bgColors}
            value={bgHex}
            onChange={(value) => {
              setBgHex(value);
              setDirty(true);
            }}
            onAdd={addBgColor}
            placeholder="#f5f5f5"
          />

          <ColorCard
            title="Button colour"
            subtitle="Choose a colour or write any hex value."
            colors={btnColors}
            value={btnHex}
            onChange={(value) => {
              setBtnHex(value);
              setDirty(true);
            }}
            onAdd={addBtnColor}
            placeholder="#111111"
          />

          <TouchableOpacity
            disabled={!dirty || isPending}
            onPress={handleSave}
            style={[styles.saveButton, (!dirty || isPending) && styles.disabledButton]}
          >
            {isPending ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.saveButtonText}>Save changes</Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
      </KeyboardAvoidingView>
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
  },

  previewCard: {
    marginHorizontal: 14,
    marginBottom: 14,
    backgroundColor: "#ffffff",
    borderRadius: 26,
    padding: 14,
    borderWidth: 1,
    borderColor: "#eeeeee",
  },

  previewScreen: {
    height: 170,
    borderRadius: 22,
    padding: 18,
    justifyContent: "space-between",
  },

  previewTitle: {
    fontSize: 22,
    fontWeight: "900",
  },

  previewButton: {
    height: 48,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },

  previewButtonText: {
    fontWeight: "900",
  },

  content: {
    paddingHorizontal: 14,
    paddingBottom: 30,
    gap: 14,
  },

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 26,
    padding: 18,
    borderWidth: 1,
    borderColor: "#eeeeee",
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: "#18181b",
  },

  cardSubtitle: {
    marginTop: 6,
    marginBottom: 16,
    fontSize: 13,
    color: "#71717a",
    lineHeight: 20,
  },

  swatches: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 16,
  },

  swatch: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 2,
    borderColor: "#e4e4e7",
  },

  swatchSelected: {
    borderColor: "#18181b",
    transform: [{ scale: 1.12 }],
  },

  inputRow: {
    flexDirection: "row",
    gap: 10,
  },

  input: {
    flex: 1,
    height: 52,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#d4d4d8",
    paddingHorizontal: 14,
    backgroundColor: "#fafafa",
    color: "#111",
    fontWeight: "700",
  },

  addButton: {
    width: 78,
    borderRadius: 16,
    backgroundColor: "#18181b",
    justifyContent: "center",
    alignItems: "center",
  },

  addButtonText: {
    color: "#fff",
    fontWeight: "900",
  },

  saveButton: {
    height: 56,
    borderRadius: 18,
    backgroundColor: "#18181b",
    justifyContent: "center",
    alignItems: "center",
  },

  disabledButton: {
    backgroundColor: "#d4d4d8",
  },

  saveButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "900",
  },

  centerScreen: {
    flex: 1,
    backgroundColor: "#f7f5f2",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  loadingText: {
    marginTop: 10,
    color: "#71717a",
    fontWeight: "700",
    textAlign: "center",
  },

  errorText: {
    color: "#dc2626",
    fontWeight: "900",
    textAlign: "center",
  },
});