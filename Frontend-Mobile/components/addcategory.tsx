import { useEffect, useState } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import Toast from "react-native-toast-message";
import { useAuth } from "../contexts/AuthProvider";
import { useGetCategory } from "../features/shop/hooks/useGetCategory";
import { useEditCategory } from "../features/shop/hooks/useEditCategory";


type Props = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function CategoryModal({
  open,
  setOpen,
}: Props) {
  const { storeID } = useAuth();

  const { data } = useGetCategory(storeID || "");
  const { mutate, isPending } = useEditCategory(storeID!);

  const [categories, setCategories] = useState<string[]>([]);
  const [newCategory, setNewCategory] = useState("");

  useEffect(() => {
    if (data) {
      setCategories(data);
    }
  }, [data]);

  const addCategory = () => {
    const value = newCategory.trim();

    if (!value) return;

    if (categories.includes(value)) {
      Toast.show({
        type: "error",
        text1: "Category already exists",
      });
      return;
    }

    setCategories((prev) => [...prev, value]);
    setNewCategory("");
  };

  const removeCategory = (name: string) => {
    setCategories((prev) =>
      prev.filter((item) => item !== name)
    );
  };

  const saveCategories = () => {
    if (!storeID) return;

    mutate(
      {
        id: storeID,
        categorys: categories,
      },
      {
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
            text1: "Category Error",
            text2:
              error?.response?.data ||
              "Something went wrong",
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
              <Text style={styles.title}>
                Categories
              </Text>

              <TouchableOpacity
                onPress={() => setOpen(false)}
              >
                <Text style={styles.close}>×</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.addRow}>
              <TextInput
                value={newCategory}
                onChangeText={setNewCategory}
                placeholder="New category"
                style={styles.input}
              />

              <TouchableOpacity
                style={styles.addButton}
                onPress={addCategory}
              >
                <Text style={styles.addButtonText}>
                  Add
                </Text>
              </TouchableOpacity>
            </View>

            <ScrollView
              style={styles.categoriesBox}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              {categories.map((item) => (
                <View
                  key={item}
                  style={styles.categoryItem}
                >
                  <Text style={styles.categoryName}>
                    {item}
                  </Text>

                  <TouchableOpacity
                    onPress={() => removeCategory(item)}
                  >
                    <Text style={styles.deleteText}>
                      Delete
                    </Text>
                  </TouchableOpacity>
                </View>
              ))}
            </ScrollView>

            <TouchableOpacity
              disabled={isPending}
              style={styles.saveButton}
              onPress={saveCategories}
            >
              <Text style={styles.saveText}>
                Save Categories
              </Text>
            </TouchableOpacity>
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
    backgroundColor: "#fff",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    padding: 20,
    maxHeight: "85%",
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
  },

  close: {
    fontSize: 30,
    color: "#71717a",
  },

  addRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 18,
  },

  input: {
    flex: 1,
    height: 52,
    borderWidth: 1,
    borderColor: "#e4e4e7",
    borderRadius: 14,
    paddingHorizontal: 14,
  },

  addButton: {
    width: 80,
    backgroundColor: "#18181b",
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },

  addButtonText: {
    color: "#fff",
    fontWeight: "800",
  },

  categoriesBox: {
    maxHeight: 300,
  },

  categoryItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e4e4e7",
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
  },

  categoryName: {
    fontWeight: "700",
    color: "#18181b",
  },

  deleteText: {
    color: "#dc2626",
    fontWeight: "800",
  },

  saveButton: {
    marginTop: 20,
    height: 54,
    backgroundColor: "#7e22ce",
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },

  saveText: {
    color: "#fff",
    fontWeight: "900",
  },
});