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
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRegister } from "../features/users/hooks/useRegister";
import { router } from "expo-router";
import Toast from "react-native-toast-message";



export default function SignupComponent() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { mutate, isPending } = useRegister();

  const handleSignup = () => {
    mutate(
      { name, phone, email, password },
      {
        onSuccess: (data: any) => {
         
          Toast.show({
            type: "success",
            text1: "Success",
            text2: data?.msg || String(data),
          });
          router.replace("/login");
        },
        onError: (error: any) => {
          Toast.show({
            type: "error",
            text1: "SignUp Error",
            text2: error?.response?.data || "Something went wrong",
          });

        },
      }
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 20 : 0}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.logoRow}>


          <View style={styles.logoIcon}>
            <View style={styles.logoLineVertical} />
            <View style={styles.logoLineHorizontal} />
            <View style={styles.logoLineRotateOne} />
            <View style={styles.logoLineRotateTwo} />
          </View>
        </View>

        <View style={styles.header}>
          <Text style={styles.title}>Join Linktree</Text>
          <Text style={styles.subtitle}>Sign up for free!</Text>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Name</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Enter your full name"
            style={styles.input}
            placeholderTextColor="#888"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Phone</Text>
          <TextInput
            value={phone}
            onChangeText={setPhone}
            placeholder="Enter your phone"
            keyboardType="phone-pad"
            style={styles.input}
            placeholderTextColor="#888"
          />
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
            placeholder="Create a strong password"
            secureTextEntry
            style={styles.input}
            placeholderTextColor="#888"
          />
        </View>

        <TouchableOpacity
          style={[styles.button, isPending && styles.buttonDisabled]}
          onPress={handleSignup}
          disabled={isPending}
        >
          {isPending ? (
            <ActivityIndicator />
          ) : (
            <Text style={styles.buttonText}>Continue</Text>
          )}
        </TouchableOpacity>

        <Text style={styles.terms}>
          By clicking <Text style={styles.bold}>Create account</Text>, you agree
          to the privacy policy and terms.
        </Text>

        <Text style={styles.loginText}>
          Already have an account?{" "}
          <Text style={styles.loginLink} onPress={() => router.replace("/login")}>
            Log in
          </Text>
        </Text>
      </ScrollView>
      </KeyboardAvoidingView>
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
    marginBottom: 42,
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

  header: {
    alignItems: "center",
    marginBottom: 34,
  },

  title: {
    fontSize: 42,
    fontWeight: "900",
    color: "#000",
    letterSpacing: -1,
    textAlign: "center",
  },

  subtitle: {
    marginTop: 8,
    fontSize: 22,
    color: "#52525b",
    textAlign: "center",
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

  loginText: {
    marginTop: 28,
    textAlign: "center",
    fontSize: 16,
    color: "#3f3f46",
  },

  loginLink: {
    fontWeight: "800",
    color: "#4f46e5",
  },
});