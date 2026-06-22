import { Redirect } from "expo-router";
import { ActivityIndicator, View } from "react-native";
import { useAuth } from "../contexts/AuthProvider";

export default function Index() {
  const { token, admintoken, loading } = useAuth();

  if (loading) {
    return (
      <View>
        <ActivityIndicator />
      </View>
    );
  }

  if (admintoken) {
    return <Redirect href="admin/shopmang" />;
  }

  if (token) {
    return <Redirect href="/trader/selectshop" />;
  }

  return <Redirect href="/login" />;
}