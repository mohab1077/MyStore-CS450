import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { useLogin } from "../features/users/hooks/useLogin";
import { useAuth } from "../contexts/AuthProvider";
import Toast from "react-native-toast-message";




export default function login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { mutate, isPending } = useLogin();
  const { login, adminlogin } = useAuth();

  const router = useRouter();

  const handleLogin = () => {

    mutate(
      { email, password },
      {
        onSuccess: (data: any) => {
          if (data.access === "trader") {
            login(data.msg);
            router.replace("/trader/selectshop");
            return;
          }

          adminlogin(data.msg);
          router.replace("admin/shopmang");
        },

        onError: (error: any) => {

          Toast.show({
            type: "error",
            text1: "Login Error",
            text2: error?.response?.data?.msg || "Something went wrong",
          });
        },
      }
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.logoRow}>
          <Text style={styles.logoText}>Linktree</Text>

          <View style={styles.logoIcon}>
            <View style={styles.logoLineVertical} />
            <View style={styles.logoLineHorizontal} />
            <View style={styles.logoLineRotateOne} />
            <View style={styles.logoLineRotateTwo} />
          </View>
        </View>



        <View style={styles.header}>
          <Text style={styles.title}>Login</Text>
          <Text style={styles.subtitle}>Welcome back</Text>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email</Text>

          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email"
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
            placeholderTextColor="#888"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Password</Text>

          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
            secureTextEntry
            style={styles.input}
            placeholderTextColor="#888"
          />
        </View>

        <TouchableOpacity
          style={[styles.button, isPending && styles.buttonDisabled]}
          onPress={handleLogin}
          disabled={isPending}
        >
          {isPending ? (
            <ActivityIndicator />
          ) : (
            <Text style={styles.buttonText}>Continue</Text>
          )}
        </TouchableOpacity>

        <Text style={styles.terms}>
          By clicking <Text style={styles.bold}>Login</Text>, you agree to the
          terms and privacy policy.
        </Text>

        <TouchableOpacity onPress={() => router.push("/forgetpass")}>
          <Text style={styles.forgot}>Forgot your Password?</Text>
        </TouchableOpacity>

        <Text style={styles.signupText}>
          Don&apos;t have an account?{" "}
          <Text style={styles.signupLink} onPress={() => router.replace("/signup")}>
            Sign up
          </Text>
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f3",
  },

  content: {
    paddingHorizontal: 24,
    paddingTop: 28,
    paddingBottom: 40,
  },

  logoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 24,
  },

  logoText: {
    fontSize: 28,
    fontWeight: "900",
    color: "#000",
    letterSpacing: -1,
  },

  logoIcon: {
    width: 28,
    height: 28,
    position: "relative",
  },

  logoLineVertical: {
    position: "absolute",
    left: 12,
    top: 0,
    width: 4,
    height: 28,
    borderRadius: 99,
    backgroundColor: "#84cc16",
  },

  logoLineHorizontal: {
    position: "absolute",
    left: 0,
    top: 12,
    width: 28,
    height: 4,
    borderRadius: 99,
    backgroundColor: "#84cc16",
  },

  logoLineRotateOne: {
    position: "absolute",
    left: 4,
    top: 12,
    width: 22,
    height: 4,
    borderRadius: 99,
    backgroundColor: "#84cc16",
    transform: [{ rotate: "45deg" }],
  },

  logoLineRotateTwo: {
    position: "absolute",
    left: 4,
    top: 12,
    width: 22,
    height: 4,
    borderRadius: 99,
    backgroundColor: "#84cc16",
    transform: [{ rotate: "-45deg" }],
  },

  showcase: {
    backgroundColor: "#cfa031",
    borderRadius: 32,
    padding: 24,
    marginBottom: 34,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },

  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: "#f3bf8d",
    marginBottom: 14,
  },

  showcaseName: {
    fontSize: 25,
    fontWeight: "900",
    color: "#fff",
    textAlign: "center",
  },

  showcaseDesc: {
    fontSize: 15,
    color: "rgba(255,255,255,0.9)",
    marginTop: 5,
    marginBottom: 18,
    textAlign: "center",
  },

  linkCard: {
    width: "100%",
    backgroundColor: "#e8ddd4",
    borderRadius: 999,
    paddingVertical: 15,
    paddingHorizontal: 20,
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  linkText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#27272a",
  },

  arrow: {
    fontSize: 22,
    fontWeight: "700",
    color: "#27272a",
  },

  header: {
    alignItems: "center",
    marginBottom: 28,
  },

  title: {
    fontSize: 44,
    fontWeight: "900",
    color: "#000",
    letterSpacing: -1,
  },

  subtitle: {
    marginTop: 8,
    fontSize: 22,
    color: "#52525b",
  },

  inputGroup: {
    marginBottom: 18,
  },

  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#3f3f46",
    marginBottom: 8,
  },

  input: {
    height: 54,
    width: "100%",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#e4e4e7",
    backgroundColor: "#f2f2ef",
    paddingHorizontal: 16,
    fontSize: 15,
    color: "#111",
  },

  button: {
    height: 56,
    width: "100%",
    borderRadius: 14,
    backgroundColor: "#d9d9d2",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 6,
  },

  buttonDisabled: {
    opacity: 0.7,
    backgroundColor: "#cfcfc7",
  },

  buttonText: {
    fontSize: 18,
    fontWeight: "800",
    color: "#3f3f46",
  },

  terms: {
    marginTop: 26,
    textAlign: "center",
    fontSize: 14,
    lineHeight: 22,
    color: "#52525b",
  },

  bold: {
    fontWeight: "800",
    color: "#3f3f46",
  },

  forgot: {
    marginTop: 28,
    textAlign: "center",
    fontSize: 16,
    fontWeight: "700",
    color: "#4f46e5",
  },

  signupText: {
    marginTop: 28,
    textAlign: "center",
    fontSize: 16,
    color: "#3f3f46",
  },

  signupLink: {
    fontWeight: "800",
    color: "#4f46e5",
  },
});