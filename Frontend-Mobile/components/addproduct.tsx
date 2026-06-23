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
import * as ImagePicker from "expo-image-picker";
import Toast from "react-native-toast-message";
import { useCreateProduct } from "../features/products/hooks/useCreateProduct";
import { useAuth } from "../contexts/AuthProvider";
import { useGetCategory } from "../features/shop/hooks/useGetCategory";
import { uploadImagesToBackend } from "../api/upload";



type ProductFormModalProps = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function AddProductModal({
  open,
  setOpen,
}: ProductFormModalProps) {
  const { storeID } = useAuth();
  const { mutate, isPending } = useCreateProduct();

  const { data } = useGetCategory(storeID || "");
  const categories = data || [];

  const [images, setImages] = useState<ImagePicker.ImagePickerAsset[]>([]);

  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    stock: "",
    category: "",
    attributeName: "",
    attributeValue: "",
  });

  useEffect(() => {
    if (!open) {
      setImages([]);
      setForm({
        name: "",
        price: "",
        description: "",
        stock: "",
        category: "",
        attributeName: "",
        attributeValue: "",
      });
    }
  }, [open]);

  const pickImages = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Toast.show({
        type: "error",
        text1: "Permission needed",
        text2: "Please allow access to your photos.",
      });
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      allowsMultipleSelection: true,
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });

    if (!result.canceled) {
      setImages((prev) => [...prev, ...result.assets]);
    }
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (!storeID) return;

    try {
      const uploadedUrls = await uploadImagesToBackend(images);

      const payload = {
        id: storeID,
        name: form.name,
        price: Number(form.price),
        description: form.description,
        stock: Number(form.stock),
        category: form.category,
        imgs: uploadedUrls,
        attributes: [
          {
            name: form.attributeName,
            value: form.attributeValue,
          },
        ],
      };

      mutate(payload, {
        onSuccess: (data: any) => {
          Toast.show({
            type: "success",
            text1: "Success",
            text2: String(data),
          });

          setOpen(false);
        },

        onError: (error: any) => {
          Toast.show({
            type: "error",
            text1: "Create Product Error",
            text2: error?.response?.data || "Something went wrong",
          });
        },
      });
    } catch {
      Toast.show({
        type: "error",
        text1: "Upload Error",
        text2: "Failed to upload images",
      });
    }
  };

  if (!storeID) return null;

  return (
    <Modal visible={open} animationType="slide" transparent>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View style={styles.overlay}>
          <View style={styles.modal}>
            <View style={styles.header}>
              <Text style={styles.title}>Add Product</Text>

              <TouchableOpacity onPress={() => setOpen(false)}>
                <Text style={styles.close}>×</Text>
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
              <TextInput
                placeholder="Product name"
                value={form.name}
                onChangeText={(value) =>
                  setForm((prev) => ({ ...prev, name: value }))
                }
                style={styles.input}
              />

              <TextInput
                placeholder="Price"
                value={form.price}
                keyboardType="numeric"
                onChangeText={(value) =>
                  setForm((prev) => ({ ...prev, price: value }))
                }
                style={styles.input}
              />

              <TextInput
                placeholder="Description"
                value={form.description}
                multiline
                onChangeText={(value) =>
                  setForm((prev) => ({ ...prev, description: value }))
                }
                style={[styles.input, styles.textArea]}
              />

              <TouchableOpacity style={styles.uploadBox} onPress={pickImages}>
                <Text style={styles.uploadText}>📷 Click to upload images</Text>
              </TouchableOpacity>

              {images.length > 0 && (
                <View style={styles.imageGrid}>
                  {images.map((img, index) => (
                    <View key={img.uri} style={styles.previewWrap}>
                      <Image source={{ uri: img.uri }} style={styles.preview} />

                      <TouchableOpacity
                        style={styles.removeImage}
                        onPress={() => removeImage(index)}
                      >
                        <Text style={styles.removeText}>×</Text>
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              )}

              <View style={styles.row}>
                <TextInput
                  placeholder="Attribute name"
                  value={form.attributeName}
                  onChangeText={(value) =>
                    setForm((prev) => ({ ...prev, attributeName: value }))
                  }
                  style={[styles.input, styles.halfInput]}
                />

                <TextInput
                  placeholder="Attribute value"
                  value={form.attributeValue}
                  onChangeText={(value) =>
                    setForm((prev) => ({ ...prev, attributeValue: value }))
                  }
                  style={[styles.input, styles.halfInput]}
                />
              </View>

              <TextInput
                placeholder="Stock"
                value={form.stock}
                keyboardType="numeric"
                onChangeText={(value) =>
                  setForm((prev) => ({ ...prev, stock: value }))
                }
                style={styles.input}
              />

              <Text style={styles.label}>Category</Text>

              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <View style={styles.categoryRow}>
                  {categories.map((cat: string) => (
                    <TouchableOpacity
                      key={cat}
                      onPress={() =>
                        setForm((prev) => ({ ...prev, category: cat }))
                      }
                      style={[
                        styles.categoryChip,
                        form.category === cat && styles.categoryChipActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.categoryText,
                          form.category === cat && styles.categoryTextActive,
                        ]}
                      >
                        {cat}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>

              <TouchableOpacity
                style={[styles.submitButton, isPending && styles.disabledButton]}
                disabled={isPending}
                onPress={handleSubmit}
              >
                {isPending ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.submitText}>Submit</Text>
                )}
              </TouchableOpacity>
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
    minHeight: 95,
    paddingTop: 14,
    textAlignVertical: "top",
  },

  uploadBox: {
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "#d4d4d8",
    borderRadius: 18,
    paddingVertical: 24,
    alignItems: "center",
    marginBottom: 14,
  },

  uploadText: {
    color: "#71717a",
    fontWeight: "700",
  },

  imageGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 14,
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

  row: {
    flexDirection: "row",
    gap: 10,
  },

  halfInput: {
    flex: 1,
  },

  label: {
    marginBottom: 8,
    fontSize: 14,
    fontWeight: "800",
    color: "#3f3f46",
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

  submitButton: {
    height: 54,
    borderRadius: 16,
    backgroundColor: "#7e22ce",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 4,
    marginBottom: 20,
  },

  disabledButton: {
    opacity: 0.7,
  },

  submitText: {
    color: "#fff",
    fontWeight: "900",
    fontSize: 15,
  },
});