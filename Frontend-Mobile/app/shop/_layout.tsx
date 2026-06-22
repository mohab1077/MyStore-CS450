import { Tabs } from "expo-router";

export default function TraderLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="products"
        options={{
          title: "Products",
        }}
      />

      <Tabs.Screen
        name="orders"
        options={{
          title: "Orders",
        }}
      />

      <Tabs.Screen
        name="invoices"
        options={{
          title: "Invoices",
        }}
      />

      <Tabs.Screen
        name="others"
        options={{
          title: "Others",
        }}
      />
    </Tabs>
  );
}