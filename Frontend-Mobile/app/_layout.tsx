import { QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { queryClient } from "../api/queryClient";
import { AuthProvider } from "../contexts/AuthProvider";
import Toast from "react-native-toast-message";


export default function Layout() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        />
        <Toast />
      </AuthProvider>
    </QueryClientProvider>
  );
}