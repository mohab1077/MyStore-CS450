import { useEffect, useMemo, useState } from "react";
import {
    View,
    Text,
    Image,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    SafeAreaView,
    ScrollView,
    ActivityIndicator,
} from "react-native";
import Toast from "react-native-toast-message";

import { useAuth } from "../../contexts/AuthProvider";
import { useGetTraderProducts } from "../../features/products/hooks/useGetTraderProducts";
import { useDeleteProduct } from "../../features/products/hooks/useDeleteProduct";
import { useEditProduct } from "../../features/products/hooks/useEditProduct";
import { useSearchTraderProducts } from "../../features/products/hooks/useSearchTraderProducts";
import { useSearchAllTraderProducts } from "../../features/products/hooks/useSearchAllTraderProducts";
import { useGetTraderProductsByCategory } from "../../features/products/hooks/useGetTraderProductsByCategory";
import { useGetCategory } from "../../features/shop/hooks/useGetCategory";
import AddProductModal from "../../components/addproduct";
import CategoryModal from "../../components/addcategory";
import EditProductModal from "../../components/editproduct";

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

const API_URL = process.env.EXPO_PUBLIC_API_URL;

const getImageUrl = (url?: string) => {
    if (!url) return "https://placehold.co/200x200?text=No+Image";

    return url.replace("http://localhost:5001", API_URL || "");
};

const getProductsArray = (response: any): ProductRow[] => {
    if (Array.isArray(response)) return response;
    if (Array.isArray(response?.data)) return response.data;
    return [];
};

function StatusBadge({ status }: { status: ProductStatus }) {
    return (
        <View
            style={[
                styles.badge,
                status === "active" ? styles.activeBadge : styles.hiddenBadge,
            ]}
        >
            <Text
                style={[
                    styles.badgeText,
                    status === "active" ? styles.activeText : styles.hiddenText,
                ]}
            >
                {status}
            </Text>
        </View>
    );
}

function ProductCard({
    product,
    onView,
    onEdit,
    onDelete,
    onToggleStatus,
}: {
    product: ProductRow;
    onView: () => void;
    onEdit: () => void;
    onDelete: () => void;
    onToggleStatus: () => void;
}) {
    return (
        <View style={styles.productCard}>
            <View style={styles.productTop}>
                <Image
                    source={{ uri: getImageUrl(product.imgs?.[0]) }}
                    style={styles.productImage}
                />

                <View style={styles.productInfo}>
                    <Text numberOfLines={1} style={styles.productName}>
                        {product.name}
                    </Text>

                    <Text style={styles.productCategory}>{product.category}</Text>

                    <View style={styles.metaRow}>
                        <StatusBadge status={product.status} />
                        <Text style={styles.metaText}>Stock: {product.stock}</Text>
                        <Text style={styles.priceText}>${product.price.toFixed(2)}</Text>
                    </View>
                </View>
            </View>

            <Text numberOfLines={2} style={styles.description}>
                {product.description}
            </Text>

            <View style={styles.actionsRow}>
                <TouchableOpacity style={styles.actionButton} onPress={onView}>
                    <Text style={styles.actionText}>View</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton} onPress={onEdit}>
                    <Text style={styles.actionText}>Edit</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton} onPress={onToggleStatus}>
                    <Text style={styles.actionText}>Status</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
                    <Text style={styles.deleteText}>Delete</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

function ProductDetails({
    product,
    onClose,
}: {
    product: ProductRow | null;
    onClose: () => void;
}) {
    if (!product) return null;

    return (
        <View style={styles.detailsBox}>
            <View style={styles.detailsHeader}>
                <Text numberOfLines={1} style={styles.detailsTitle}>
                    {product.name}
                </Text>

                <TouchableOpacity onPress={onClose}>
                    <Text style={styles.closeText}>×</Text>
                </TouchableOpacity>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {product.imgs?.map((img, index) => (
                    <Image
                        key={`${img}-${index}`}
                        source={{ uri: getImageUrl(img) }}
                        style={styles.detailsImage}
                    />
                ))}
            </ScrollView>

            <View style={styles.detailsGrid}>
                <Text style={styles.detailsLabel}>Price</Text>
                <Text style={styles.detailsValue}>${product.price.toFixed(2)}</Text>

                <Text style={styles.detailsLabel}>Stock</Text>
                <Text style={styles.detailsValue}>{product.stock}</Text>

                <Text style={styles.detailsLabel}>Category</Text>
                <Text style={styles.detailsValue}>{product.category}</Text>

                <Text style={styles.detailsLabel}>Description</Text>
                <Text style={styles.detailsValue}>{product.description}</Text>
            </View>

            <Text style={styles.attributesTitle}>Attributes</Text>

            {product.attributes?.map((attr, index) => (
                <View key={index} style={styles.attributeItem}>
                    <Text style={styles.detailsLabel}>{attr.name}</Text>
                    <Text style={styles.detailsValue}>{attr.value}</Text>
                </View>
            ))}
        </View>
    );
}

function ProductManagementPage({
    data,
    onModeChange,
}: {
    data: ProductRow[];
    onModeChange?: (active: boolean) => void;
}) {
    const { storeID } = useAuth();

    const [products, setProducts] = useState<ProductRow[]>([]);
    const [selectedProduct, setSelectedProduct] = useState<ProductRow | null>(
        null
    );
    const [editOpen, setEditOpen] = useState(false);
    const [categoryOpen, setCategoryOpen] = useState(false);
    const [addOpen, setAddOpen] = useState(false);
    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [page, setPage] = useState(1);

    const { mutate: editMutate } = useEditProduct();
    const deleteMutation = useDeleteProduct();

    const { data: categoryData } = useGetCategory(storeID || "");
    const categories = ["All", ...(categoryData || [])];

    useEffect(() => {
        setProducts(data);
    }, [data]);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search.trim());
        }, 500);

        return () => clearTimeout(timer);
    }, [search]);

    const isSearchMode = debouncedSearch.length > 0;
    const isCategoryMode = !isSearchMode && selectedCategory !== "All";

    useEffect(() => {
        onModeChange?.(isSearchMode || isCategoryMode);
    }, [isSearchMode, isCategoryMode]);

    const { data: suggestionsResponse } = useSearchTraderProducts(
        storeID || "",
        debouncedSearch
    );

    const {
        data: searchAllResponse,
        isLoading: isSearchLoading,
        isFetching: isSearchFetching,
    } = useSearchAllTraderProducts(storeID || "", debouncedSearch, page);

    const {
        data: categoryResponse,
        isLoading: isCategoryLoading,
        isFetching: isCategoryFetching,
    } = useGetTraderProductsByCategory(storeID || "", selectedCategory, page);

    const suggestions = getProductsArray(suggestionsResponse).slice(0, 5);

    const currentProducts = useMemo(() => {
        if (isSearchMode) return getProductsArray(searchAllResponse);
        if (isCategoryMode) return getProductsArray(categoryResponse);
        return products;
    }, [isSearchMode, isCategoryMode, searchAllResponse, categoryResponse, products]);

    const isLoading = isSearchLoading || isCategoryLoading;
    const isFetching = isSearchFetching || isCategoryFetching;

    const pageInfo = isSearchMode
        ? searchAllResponse
        : isCategoryMode
            ? categoryResponse
            : null;

    const deleteProduct = (_id: string) => {
        if (!storeID) return;

        deleteMutation.mutate(
            { id: storeID, _id },
            {
                onSuccess: (data: any) => {
                    Toast.show({
                        type: "success",
                        text1: "Success",
                        text2: String(data),
                    });
                },
                onError: (error: any) => {
                    Toast.show({
                        type: "error",
                        text1: "Delete Error",
                        text2: error?.response?.data || "Something went wrong",
                    });
                },
            }
        );

        setProducts((prev) => prev.filter((item) => item._id !== _id));
    };

    const toggleProductStatus = (product: ProductRow) => {
        if (!storeID) return;

        const nextStatus = product.status === "active" ? "hidden" : "active";

        const updated = {
            ...product,
            status: nextStatus as ProductStatus,
        };

        editMutate(
            {
                id: storeID,
                _id: updated._id,
                name: updated.name,
                price: updated.price,
                description: updated.description,
                imgs: updated.imgs,
                attributes: updated.attributes,
                stock: updated.stock,
                category: updated.category,
                statuss: updated.status,
            },
            {
                onSuccess: (data: any) => {
                    Toast.show({
                        type: "success",
                        text1: "Updated",
                        text2: String(data),
                    });
                },
                onError: (error: any) => {
                    Toast.show({
                        type: "error",
                        text1: "Update Error",
                        text2: error?.response?.data || "Something went wrong",
                    });
                },
            }
        );

        setProducts((prev) =>
            prev.map((item) => (item._id === product._id ? updated : item))
        );
    };

    return (
        <View style={styles.management}>
            <View style={styles.topBar}>
                <Text style={styles.screenTitle}>Product Management</Text>

                <View style={styles.topButtons}>
                    <TouchableOpacity style={styles.addButton} onPress={() => setAddOpen(true)}>
                        <Text style={styles.addButtonText}>+ Add Product</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.categoryButton} onPress={() => setCategoryOpen(true)}>
                        <Text style={styles.categoryButtonText}>Categories</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <View style={styles.filterCard}>
                <TextInput
                    value={search}
                    onChangeText={(value) => {
                        setSearch(value);
                        setPage(1);
                    }}
                    placeholder="Search product..."
                    placeholderTextColor="#a1a1aa"
                    style={styles.searchInput}
                />

                {search.trim().length > 0 && suggestions.length > 0 && (
                    <View style={styles.suggestionsBox}>
                        {suggestions.map((item) => (
                            <TouchableOpacity
                                key={item._id}
                                style={styles.suggestionItem}
                                onPress={() => {
                                    setSearch(item.name);
                                    setDebouncedSearch(item.name);
                                    setSelectedCategory("All");
                                    setPage(1);
                                }}
                            >
                                <Image
                                    source={{ uri: getImageUrl(item.imgs?.[0]) }}
                                    style={styles.suggestionImage}
                                />

                                <View>
                                    <Text style={styles.suggestionName}>{item.name}</Text>
                                    <Text style={styles.suggestionCategory}>{item.category}</Text>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </View>
                )}

                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    style={styles.categoriesScroll}
                >
                    {categories.map((cat) => (
                        <TouchableOpacity
                            key={cat}
                            style={[
                                styles.categoryChip,
                                selectedCategory === cat && styles.categoryChipActive,
                            ]}
                            onPress={() => {
                                setSelectedCategory(cat);
                                setSearch("");
                                setDebouncedSearch("");
                                setPage(1);
                            }}
                        >
                            <Text
                                style={[
                                    styles.categoryChipText,
                                    selectedCategory === cat && styles.categoryChipTextActive,
                                ]}
                            >
                                {cat}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            {isFetching && (
                <Text style={styles.updatingText}>Updating products...</Text>
            )}

            {isLoading ? (
                <View style={styles.loadingBox}>
                    <ActivityIndicator />
                    <Text style={styles.loadingText}>Loading products...</Text>
                </View>
            ) : currentProducts.length === 0 ? (
                <View style={styles.emptyBox}>
                    <Text style={styles.emptyText}>No products found</Text>
                </View>
            ) : (
                <View style={styles.productsList}>
                    {currentProducts.map((product) => (
                        <ProductCard
                            key={product._id}
                            product={product}
                            onView={() => setSelectedProduct(product)}
                            onEdit={() => {
                                setSelectedProduct(product);
                                setEditOpen(true);
                            }}
                            onDelete={() => deleteProduct(product._id)}
                            onToggleStatus={() => toggleProductStatus(product)}
                        />
                    ))}
                </View>
            )}

            {pageInfo && (
                <View style={styles.pagination}>
                    <TouchableOpacity
                        disabled={page <= 1}
                        onPress={() => setPage((prev) => Math.max(prev - 1, 1))}
                    >
                        <Text style={[styles.pageArrow, page <= 1 && styles.disabledText]}>
                            ‹
                        </Text>
                    </TouchableOpacity>

                    <Text style={styles.pageText}>
                        Page {page} / {Math.max(1, pageInfo?.totalPages || 1)}
                    </Text>

                    <TouchableOpacity
                        disabled={page >= Math.max(1, pageInfo?.totalPages || 1)}
                        onPress={() => setPage((prev) => prev + 1)}
                    >
                        <Text
                            style={[
                                styles.pageArrow,
                                page >= Math.max(1, pageInfo?.totalPages || 1) &&
                                styles.disabledText,
                            ]}
                        >
                            ›
                        </Text>
                    </TouchableOpacity>
                </View>
            )}

            {selectedProduct && (
                <ProductDetails
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                />
            )}

            {addOpen && (
                <AddProductModal
                    open={addOpen}
                    setOpen={setAddOpen}
                />
            )}

            {categoryOpen && (
                <CategoryModal
                    open={categoryOpen}
                    setOpen={setCategoryOpen}
                />)}

            {editOpen && (
                <EditProductModal
                    open={editOpen}
                    setOpen={setEditOpen}
                    product={selectedProduct}
                    onSaved={(updated) => {
                        setProducts((prev) =>
                            prev.map((item) =>
                                item._id === updated._id ? updated : item
                            )
                        );
                    }}
                />
            )}


        </View>
    );
}

export default function ProductPage() {
    const { storeID } = useAuth();

    const [products, setProducts] = useState<ProductRow[]>([]);
    const [totalPages, setTotalPages] = useState(1);
    const [page, setPage] = useState(1);
    const [isSpecialMode, setIsSpecialMode] = useState(false);

    const { data, isLoading, error } = useGetTraderProducts(storeID ?? "", page);

    useEffect(() => {
        if (data) {
            setProducts(data.data ?? []);
            setTotalPages(Math.max(1, data.totalPages || 1));
        }
    }, [data]);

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
                <Text style={styles.loadingText}>Loading products...</Text>
            </SafeAreaView>
        );
    }

    if (error) {
        return (
            <SafeAreaView style={styles.centerScreen}>
                <Text style={styles.errorText}>Error loading products</Text>
            </SafeAreaView>
        );
    }

    return (
        
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <ProductManagementPage
                    data={products}
                    onModeChange={setIsSpecialMode}
                />

                {!isSpecialMode && (
                    <View style={styles.pagination}>
                        <TouchableOpacity
                            disabled={page <= 1}
                            onPress={() => setPage((prev) => Math.max(prev - 1, 1))}
                        >
                            <Text style={[styles.pageArrow, page <= 1 && styles.disabledText]}>
                                ‹
                            </Text>
                        </TouchableOpacity>

                        <Text style={styles.pageText}>
                            {page} / {totalPages}
                        </Text>

                        <TouchableOpacity
                            disabled={page >= totalPages}
                            onPress={() => setPage((prev) => prev + 1)}
                        >
                            <Text
                                style={[
                                    styles.pageArrow,
                                    page >= totalPages && styles.disabledText,
                                ]}
                            >
                                ›
                            </Text>
                        </TouchableOpacity>
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#f7f5f2",
    },

    management: {
        padding: 14,
        gap: 14,
    },

    topBar: {
        backgroundColor: "#ffffff",
        borderRadius: 22,
        padding: 16,
        borderWidth: 1,
        borderColor: "#e4e4e7",
    },

    screenTitle: {
        fontSize: 22,
        fontWeight: "900",
        color: "#18181b",
        marginBottom: 14,
    },

    topButtons: {
        flexDirection: "row",
        gap: 10,
    },

    addButton: {
        flex: 1,
        backgroundColor: "#18181b",
        borderRadius: 14,
        height: 46,
        alignItems: "center",
        justifyContent: "center",
    },

    addButtonText: {
        color: "#ffffff",
        fontWeight: "800",
        fontSize: 13,
    },

    categoryButton: {
        flex: 1,
        backgroundColor: "#f3e8ff",
        borderRadius: 14,
        height: 46,
        alignItems: "center",
        justifyContent: "center",
    },

    categoryButtonText: {
        color: "#7e22ce",
        fontWeight: "800",
        fontSize: 13,
    },

    filterCard: {
        backgroundColor: "#ffffff",
        borderRadius: 22,
        padding: 14,
        borderWidth: 1,
        borderColor: "#e4e4e7",
    },

    searchInput: {
        height: 48,
        backgroundColor: "#fafafa",
        borderWidth: 1,
        borderColor: "#d4d4d8",
        borderRadius: 14,
        paddingHorizontal: 14,
        fontSize: 14,
        color: "#18181b",
    },

    suggestionsBox: {
        marginTop: 10,
        borderWidth: 1,
        borderColor: "#e4e4e7",
        borderRadius: 16,
        overflow: "hidden",
    },

    suggestionItem: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        padding: 10,
        backgroundColor: "#ffffff",
    },

    suggestionImage: {
        width: 42,
        height: 42,
        borderRadius: 10,
        backgroundColor: "#e4e4e7",
    },

    suggestionName: {
        fontSize: 14,
        fontWeight: "800",
        color: "#18181b",
    },

    suggestionCategory: {
        fontSize: 12,
        color: "#71717a",
        marginTop: 2,
    },

    categoriesScroll: {
        marginTop: 12,
    },

    categoryChip: {
        paddingHorizontal: 14,
        height: 38,
        borderRadius: 999,
        borderWidth: 1,
        borderColor: "#e4e4e7",
        backgroundColor: "#ffffff",
        justifyContent: "center",
        marginRight: 8,
    },

    categoryChipActive: {
        backgroundColor: "#18181b",
        borderColor: "#18181b",
    },

    categoryChipText: {
        color: "#52525b",
        fontSize: 13,
        fontWeight: "700",
    },

    categoryChipTextActive: {
        color: "#ffffff",
    },

    productsList: {
        gap: 12,
    },

    productCard: {
        backgroundColor: "#ffffff",
        borderRadius: 20,
        padding: 14,
        borderWidth: 1,
        borderColor: "#e4e4e7",
    },

    productTop: {
        flexDirection: "row",
        gap: 12,
    },

    productImage: {
        width: 62,
        height: 62,
        borderRadius: 14,
        backgroundColor: "#e4e4e7",
    },

    productInfo: {
        flex: 1,
    },

    productName: {
        fontSize: 16,
        fontWeight: "900",
        color: "#18181b",
    },

    productCategory: {
        marginTop: 4,
        color: "#71717a",
        fontSize: 12,
    },

    metaRow: {
        flexDirection: "row",
        flexWrap: "wrap",
        alignItems: "center",
        gap: 8,
        marginTop: 8,
    },

    badge: {
        borderRadius: 999,
        paddingHorizontal: 10,
        paddingVertical: 4,
    },

    activeBadge: {
        backgroundColor: "#dcfce7",
    },

    hiddenBadge: {
        backgroundColor: "#e4e4e7",
    },

    badgeText: {
        fontSize: 11,
        fontWeight: "800",
        textTransform: "capitalize",
    },

    activeText: {
        color: "#047857",
    },

    hiddenText: {
        color: "#52525b",
    },

    metaText: {
        fontSize: 12,
        color: "#71717a",
    },

    priceText: {
        fontSize: 12,
        fontWeight: "900",
        color: "#18181b",
    },

    description: {
        marginTop: 10,
        fontSize: 13,
        lineHeight: 20,
        color: "#71717a",
    },

    actionsRow: {
        flexDirection: "row",
        gap: 8,
        marginTop: 12,
    },

    actionButton: {
        flex: 1,
        height: 38,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#d4d4d8",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#ffffff",
    },

    actionText: {
        fontSize: 12,
        fontWeight: "800",
        color: "#18181b",
    },

    deleteButton: {
        flex: 1,
        height: 38,
        borderRadius: 12,
        backgroundColor: "#fff1f2",
        borderWidth: 1,
        borderColor: "#fecdd3",
        alignItems: "center",
        justifyContent: "center",
    },

    deleteText: {
        fontSize: 12,
        fontWeight: "800",
        color: "#be123c",
    },

    detailsBox: {
        backgroundColor: "#ffffff",
        borderRadius: 22,
        padding: 16,
        borderWidth: 1,
        borderColor: "#e4e4e7",
    },

    detailsHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    detailsTitle: {
        flex: 1,
        fontSize: 22,
        fontWeight: "900",
        color: "#18181b",
    },

    closeText: {
        fontSize: 32,
        color: "#71717a",
        paddingHorizontal: 8,
    },

    detailsImage: {
        width: 130,
        height: 110,
        borderRadius: 16,
        marginRight: 10,
        marginTop: 14,
        backgroundColor: "#e4e4e7",
    },

    detailsGrid: {
        marginTop: 16,
        gap: 8,
    },

    detailsLabel: {
        fontSize: 12,
        color: "#71717a",
        fontWeight: "700",
    },

    detailsValue: {
        fontSize: 14,
        color: "#18181b",
        fontWeight: "700",
        marginBottom: 8,
    },

    attributesTitle: {
        marginTop: 10,
        marginBottom: 8,
        fontSize: 16,
        fontWeight: "900",
        color: "#18181b",
    },

    attributeItem: {
        backgroundColor: "#fafafa",
        borderRadius: 14,
        padding: 12,
        marginBottom: 8,
    },

    updatingText: {
        paddingHorizontal: 12,
        color: "#71717a",
        fontWeight: "700",
    },

    loadingBox: {
        padding: 30,
        alignItems: "center",
    },

    loadingText: {
        marginTop: 10,
        color: "#71717a",
        fontWeight: "700",
    },

    emptyBox: {
        backgroundColor: "#ffffff",
        borderRadius: 18,
        padding: 22,
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#e4e4e7",
    },

    emptyText: {
        color: "#71717a",
        fontWeight: "700",
    },

    pagination: {
        paddingVertical: 14,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: 28,
    },

    pageArrow: {
        fontSize: 36,
        color: "#18181b",
        fontWeight: "700",
    },

    disabledText: {
        opacity: 0.25,
    },

    pageText: {
        fontSize: 14,
        fontWeight: "800",
        color: "#52525b",
    },

    centerScreen: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f7f5f2",
    },

    errorText: {
        color: "#dc2626",
        fontWeight: "900",
    },
});