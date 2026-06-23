import { useEffect, useState } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import Toast from "react-native-toast-message";
import { useAuth } from "../contexts/AuthProvider";
import { useEditProduct } from "../features/products/hooks/useEditProduct";
import { useGetCategory } from "../features/shop/hooks/useGetCategory";



type ProductStatus = "active" | "hidden";

type ProductAttribute = {
  name: string;
  value: string;
};

export type ProductRow = {
  _id: string;
  storeId: string;
  name: string;
  price: number;
  description: string;
  imgs: string[];
  attributes: ProductAttribute[];
  stock: number;
  category: string;
  status: ProductStatus;
  createdAt: string;
  updatedAt: string;
  __v: number;
};

type Props = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  product: ProductRow | null;
  onSaved?: (product: ProductRow) => void;
};

const API_URL = process.env.EXPO_PUBLIC_API_URL;

const getImageUrl = (url?: string) => {
  if (!url) return "";

  return url.replace("http://localhost:5001", API_URL || "");
};

export default function EditProductModal({
  open,
  setOpen,
  product,
  onSaved,
}: Props) {
  const { storeID } = useAuth();
  const { mutate, isPending } = useEditProduct();
  const { data } = useGetCategory(storeID || "");

  const categories = data || [];

  const [form, setForm] = useState<ProductRow | null>(product);

  useEffect(() => {
    if (product) {
      setForm({
        ...product,
        imgs: [...product.imgs],
        attributes: product.attributes.map((attr) => ({ ...attr })),
      });
    }
  }, [product]);

  if (!storeID || !product || !form) return null;

  const updateAttribute = (
    index: number,
    field: "name" | "value",
    value: string
  ) => {
    setForm((prev) => {
      if (!prev) return prev;

      const next = prev.attributes.map((attr, i) =>
        i === index ? { ...attr, [field]: value } : attr
      );

      return {
        ...prev,
        attributes: next,
      };
    });
  };

  const addAttribute = () => {
    setForm((prev) => {
      if (!prev) return prev;

      return {
        ...prev,
        attributes: [...prev.attributes, { name: "", value: "" }],
      };
    });
  };

  const removeAttribute = (index: number) => {
    setForm((prev) => {
      if (!prev) return prev;

      return {
        ...prev,
        attributes: prev.attributes.filter((_, i) => i !== index),
      };
    });
  };

  const removeImage = (index: number) => {
    setForm((prev) => {
      if (!prev) return prev;

      return {
        ...prev,
        imgs: prev.imgs.filter((_, i) => i !== index),
      };
    });
  };

  const handleSave = () => {
    if (!form || !storeID) return;

    const updatedProduct: ProductRow = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      imgs: form.imgs.filter((img) => img.trim() !== ""),
      attributes: form.attributes.filter(
        (attr) => attr.name.trim() || attr.value.trim()
      ),
    };

    mutate(
      {
        id: storeID,
        _id: updatedProduct._id,
        name: updatedProduct.name,
        price: updatedProduct.price,
        description: updatedProduct.description,
        imgs: updatedProduct.imgs,
        attributes: updatedProduct.attributes,
        stock: updatedProduct.stock,
        category: updatedProduct.category,
        statuss: updatedProduct.status,
      },
      {
        onSuccess: (data: any) => {
          Toast.show({
            type: "success",
            text1: "Success",
            text2: String(data),
          });

          onSaved?.(updatedProduct);
          setOpen(false);
        },

        onError: (error: any) => {
          Toast.show({
            type: "error",
            text1: "Edit Product Error",
            text2: error?.response?.data || "Something went wrong",
          });
        },
      }
    );
  };

  return (
    <Modal visible={open} animationType="slide" transparent>
      <KeyboardAvoidingView
    style={{ flex: 1 }}
    behavior={Platform.OS === "ios" ? "padding" : "height"}
  >
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <View style={styles.header}>
            <Text style={styles.title}>Edit Product</Text>

            <TouchableOpacity onPress={() => setOpen(false)}>
              <Text style={styles.close}>×</Text>
            </TouchableOpacity>
          </View>

          <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
            <Text style={styles.label}>Name</Text>
            <TextInput
              value={form.name}
              onChangeText={(value) =>
                setForm((prev) => (prev ? { ...prev, name: value } : prev))
              }
              style={styles.input}
            />

            <View style={styles.row}>
              <View style={styles.halfBox}>
                <Text style={styles.label}>Price</Text>
                <TextInput
                  value={String(form.price)}
                  keyboardType="numeric"
                  onChangeText={(value) =>
                    setForm((prev) =>
                      prev ? { ...prev, price: Number(value) } : prev
                    )
                  }
                  style={styles.input}
                />
              </View>

              <View style={styles.halfBox}>
                <Text style={styles.label}>Stock</Text>
                <TextInput
                  value={String(form.stock)}
                  keyboardType="numeric"
                  onChangeText={(value) =>
                    setForm((prev) =>
                      prev ? { ...prev, stock: Number(value) } : prev
                    )
                  }
                  style={styles.input}
                />
              </View>
            </View>

            <Text style={styles.label}>Category</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.categoryRow}>
                {categories.map((item: string) => (
                  <TouchableOpacity
                    key={item}
                    onPress={() =>
                      setForm((prev) =>
                        prev ? { ...prev, category: item } : prev
                      )
                    }
                    style={[
                      styles.categoryChip,
                      form.category === item && styles.categoryChipActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.categoryText,
                        form.category === item && styles.categoryTextActive,
                      ]}
                    >
                      {item}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>

            <Text style={styles.label}>Status</Text>
            <View style={styles.statusRow}>
              {(["active", "hidden"] as ProductStatus[]).map((status) => (
                <TouchableOpacity
                  key={status}
                  onPress={() =>
                    setForm((prev) =>
                      prev ? { ...prev, status } : prev
                    )
                  }
                  style={[
                    styles.statusChip,
                    form.status === status && styles.statusChipActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      form.status === status && styles.statusTextActive,
                    ]}
                  >
                    {status}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.label}>Description</Text>
            <TextInput
              value={form.description}
              multiline
              onChangeText={(value) =>
                setForm((prev) =>
                  prev ? { ...prev, description: value } : prev
                )
              }
              style={[styles.input, styles.textArea]}
            />

            <View style={styles.sectionHeader}>
              <Text style={styles.label}>Images</Text>
            </View>

            <View style={styles.imageGrid}>
              {form.imgs.map((img, index) => (
                <View key={`${img}-${index}`} style={styles.previewWrap}>
                  <Image
                    source={{ uri: getImageUrl(img) }}
                    style={styles.preview}
                  />

                  <TouchableOpacity
                    style={styles.removeImage}
                    onPress={() => removeImage(index)}
                  >
                    <Text style={styles.removeText}>×</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>

            <View style={styles.sectionHeader}>
              <Text style={styles.label}>Attributes</Text>

              <TouchableOpacity onPress={addAttribute}>
                <Text style={styles.addAttribute}>+ Add</Text>
              </TouchableOpacity>
            </View>

            {form.attributes.map((attr, index) => (
              <View key={index} style={styles.attributeBox}>
                <TextInput
                  value={attr.name}
                  placeholder="Attribute name"
                  onChangeText={(value) =>
                    updateAttribute(index, "name", value)
                  }
                  style={styles.input}
                />

                <TextInput
                  value={attr.value}
                  placeholder="Attribute value"
                  onChangeText={(value) =>
                    updateAttribute(index, "value", value)
                  }
                  style={styles.input}
                />

                <TouchableOpacity
                  style={styles.deleteAttribute}
                  onPress={() => removeAttribute(index)}
                >
                  <Text style={styles.deleteAttributeText}>Delete attribute</Text>
                </TouchableOpacity>
              </View>
            ))}

            <View style={styles.footer}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setOpen(false)}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity
                disabled={isPending}
                style={[styles.saveButton, isPending && styles.disabledButton]}
                onPress={handleSave}
              >
                {isPending ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.saveText}>Save changes</Text>
                )}
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "flex-end",
  },

  modal: {
    maxHeight: "92%",
    backgroundColor: "#fff",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  },

  title: {
    fontSize: 22,
    fontWeight: "900",
    color: "#18181b",
  },

  close: {
    fontSize: 32,
    color: "#71717a",
  },

  label: {
    marginBottom: 8,
    fontSize: 14,
    fontWeight: "800",
    color: "#3f3f46",
  },

  input: {
    minHeight: 52,
    borderWidth: 1,
    borderColor: "#e4e4e7",
    borderRadius: 14,
    paddingHorizontal: 14,
    marginBottom: 12,
    fontSize: 14,
    backgroundColor: "#fafafa",
    color: "#111",
  },

  textArea: {
    minHeight: 100,
    paddingTop: 14,
    textAlignVertical: "top",
  },

  row: {
    flexDirection: "row",
    gap: 10,
  },

  halfBox: {
    flex: 1,
  },

  categoryRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 18,
  },

  categoryChip: {
    borderWidth: 1,
    borderColor: "#e4e4e7",
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: "#fff",
  },

  categoryChipActive: {
    backgroundColor: "#7e22ce",
    borderColor: "#7e22ce",
  },

  categoryText: {
    color: "#52525b",
    fontWeight: "700",
  },

  categoryTextActive: {
    color: "#fff",
  },

  statusRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 16,
  },

  statusChip: {
    flex: 1,
    height: 44,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#e4e4e7",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },

  statusChipActive: {
    backgroundColor: "#18181b",
    borderColor: "#18181b",
  },

  statusText: {
    color: "#52525b",
    fontWeight: "800",
    textTransform: "capitalize",
  },

  statusTextActive: {
    color: "#fff",
  },

  sectionHeader: {
    marginTop: 6,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  addAttribute: {
    color: "#4f46e5",
    fontWeight: "900",
  },

  imageGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 16,
  },

  previewWrap: {
    width: "30%",
    aspectRatio: 1,
    position: "relative",
  },

  preview: {
    width: "100%",
    height: "100%",
    borderRadius: 14,
    backgroundColor: "#e4e4e7",
  },

  removeImage: {
    position: "absolute",
    right: 5,
    top: 5,
    backgroundColor: "rgba(0,0,0,0.65)",
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },

  removeText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "900",
  },

  attributeBox: {
    borderWidth: 1,
    borderColor: "#e4e4e7",
    borderRadius: 18,
    padding: 12,
    marginBottom: 12,
    backgroundColor: "#fff",
  },

  deleteAttribute: {
    height: 44,
    borderRadius: 14,
    backgroundColor: "#fff1f2",
    borderWidth: 1,
    borderColor: "#fecdd3",
    justifyContent: "center",
    alignItems: "center",
  },

  deleteAttributeText: {
    color: "#be123c",
    fontWeight: "800",
  },

  footer: {
    flexDirection: "row",
    gap: 10,
    marginTop: 12,
    marginBottom: 20,
  },

  cancelButton: {
    flex: 1,
    height: 54,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#d4d4d8",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },

  cancelText: {
    fontWeight: "900",
    color: "#18181b",
  },

  saveButton: {
    flex: 1,
    height: 54,
    borderRadius: 16,
    backgroundColor: "#4f46e5",
    justifyContent: "center",
    alignItems: "center",
  },

  disabledButton: {
    opacity: 0.7,
  },

  saveText: {
    color: "#fff",
    fontWeight: "900",
  },
});