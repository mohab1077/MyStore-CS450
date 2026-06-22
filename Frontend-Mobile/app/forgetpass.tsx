import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    SafeAreaView,
    Alert,
    ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "../contexts/AuthProvider";
import { useSendCode } from "../features/users/hooks/useSendCode";
import { useConfirmCode } from "../features/users/hooks/useConfirmCode";
import { useChangePassword } from "../features/users/hooks/useChangePassword";
import Toast from "react-native-toast-message";

export default function PasswordResetFlow() {
    const [step, setStep] = useState<0 | 1 | 2 | 3>(0);

    const [email, setEmail] = useState("");
    const [code, setCode] = useState("");
    const [pass1, setPass1] = useState("");
    const [pass2, setPass2] = useState("");

    const { login, logout } = useAuth();
    const router = useRouter();

    const { mutate: sendCodeMutate, isPending: isSending } = useSendCode();
    const { mutate: confirmCodeMutate, isPending: isConfirming } =
        useConfirmCode();
    const { mutate: changePasswordMutate, isPending: isChanging } =
        useChangePassword();

    const emailValid = /.+@.+\..+/.test(email);
    const codeValid = /^\d{6}$/.test(code);
    const passValid = pass1.length >= 6 && pass1 === pass2;

    const getErrorMessage = (error: any) => {
        return (
            error?.response?.data?.msg ||
            error?.response?.data ||
            "Something went wrong"
        );
    };

    const handleSendCode = () => {
        sendCodeMutate(
            { email },
            {
                onSuccess: (data: any) => {

                    Toast.show({
                        type: "success",
                        text1: "Success",
                        text2: data?.msg || String(data),
                    });
                    setStep(1);
                },
                onError: (error: any) => {


                    Toast.show({
                        type: "error",
                        text1: getErrorMessage(error),

                    });
                },
            }
        );
    };

    const handleConfirmCode = () => {
        confirmCodeMutate(
            { email, code },
            {
                onSuccess: (data: any) => {
                    login(data?.msg);
                    setStep(2);
                },
                onError: (error: any) => {
                    Toast.show({
                        type: "error",
                        text1: getErrorMessage(error),

                    });
                },
            }
        );
    };

    const handleChangePassword = () => {
        changePasswordMutate(
            { password: pass1 },
            {
                onSuccess: (data: any) => {
            

                    logout();
                    setStep(3);
                },
                onError: (error: any) => {
                    Toast.show({
                        type: "error",
                        text1: getErrorMessage(error),

                    });
                },
            }
        );
    };

    const resetFlow = () => {
        setStep(0);
        setEmail("");
        setCode("");
        setPass1("");
        setPass2("");
        router.back();
    };

    const PrimaryButton = ({
        disabled,
        children,
        onPress,
    }: {
        disabled: boolean;
        children: React.ReactNode;
        onPress: () => void;
    }) => {
        return (
            <TouchableOpacity
                disabled={disabled}
                onPress={onPress}
                style={[styles.button, disabled && styles.buttonDisabled]}
            >
                {disabled &&
                    (isSending || isConfirming || isChanging) ? (
                    <ActivityIndicator color="#fff" />
                ) : (
                    <Text style={[styles.buttonText, disabled && styles.buttonTextDisabled]}>
                        {children}
                    </Text>
                )}
            </TouchableOpacity>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.card}>

                {step === 0 && (
                    <>
                        <View style={styles.iconBox}>
                            <Text style={styles.iconText}>✉️</Text>
                        </View>

                        <Text style={styles.title}>Forgot password?</Text>

                        <Text style={styles.desc}>
                            No worries. Enter your email and we’ll send you a reset code.
                        </Text>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Email address</Text>

                            <TextInput
                                value={email}
                                onChangeText={setEmail}
                                placeholder="example@email.com"
                                keyboardType="email-address"
                                autoCapitalize="none"
                                style={styles.input}
                                placeholderTextColor="#9ca3af"
                            />
                        </View>

                        <PrimaryButton
                            disabled={!emailValid || isSending}
                            onPress={handleSendCode}
                        >
                            {isSending ? "Sending..." : "Send reset code"}
                        </PrimaryButton>

                        <TouchableOpacity onPress={() => router.back()}>
                            <Text style={styles.backLogin}>Back to login</Text>
                        </TouchableOpacity>
                    </>
                )}
                {step === 1 && (
                    <>
                        <Text style={styles.title}>Check your email</Text>

                        <Text style={styles.desc}>
                            Enter the 6-digit code we just emailed you.
                        </Text>

                        <TextInput
                            value={code}
                            onChangeText={(text) => setCode(text.replace(/[^0-9]/g, ""))}
                            placeholder="123456"
                            keyboardType="number-pad"
                            maxLength={6}
                            style={[styles.input, styles.codeInput]}
                            placeholderTextColor="#888"
                        />

                        <PrimaryButton
                            disabled={!codeValid || isConfirming}
                            onPress={handleConfirmCode}
                        >
                            {isConfirming ? "Verifying..." : "Verify Code"}
                        </PrimaryButton>

                        <TouchableOpacity onPress={() => setStep(0)}>
                            <Text style={styles.link}>Back</Text>
                        </TouchableOpacity>
                    </>
                )}

                {step === 2 && (
                    <>
                        <Text style={styles.title}>Reset password</Text>

                        <Text style={styles.desc}>Enter your new password.</Text>

                        <TextInput
                            value={pass1}
                            onChangeText={setPass1}
                            placeholder="Enter new password"
                            secureTextEntry
                            style={styles.input}
                            placeholderTextColor="#888"
                        />

                        <TextInput
                            value={pass2}
                            onChangeText={setPass2}
                            placeholder="Confirm new password"
                            secureTextEntry
                            style={[styles.input, styles.inputMargin]}
                            placeholderTextColor="#888"
                        />

                        <PrimaryButton
                            disabled={!passValid || isChanging}
                            onPress={handleChangePassword}
                        >
                            {isChanging ? "Saving..." : "Reset Password"}
                        </PrimaryButton>
                    </>
                )}

                {step === 3 && (
                    <>
                        <Text style={styles.title}>Password Reset Successful</Text>

                        <Text style={styles.desc}>
                            Your password has been updated. You can now log in with your new
                            password.
                        </Text>

                        <TouchableOpacity onPress={resetFlow}>
                            <Text style={styles.link}>Back to log in</Text>
                        </TouchableOpacity>
                    </>
                )}
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#ffffff",
        justifyContent: "center",
        padding: 24,
    },

    card: {
        width: "100%",
        height: "100%",
        backgroundColor: "#ffffff",

        padding: 24,
        alignItems: "center",

    },






    inputMargin: {
        marginTop: 12,
    },

    codeInput: {
        textAlign: "center",
        letterSpacing: 8,
        fontSize: 18,
        fontWeight: "700",
    },





    link: {
        marginTop: 24,
        fontSize: 15,
        fontWeight: "700",
        color: "#9333ea",
        textAlign: "center",
    },

    iconBox: {
        width: 72,
        height: 72,
        borderRadius: 36,
        backgroundColor: "#f3f0ff",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 22,
    },

    iconText: {
        fontSize: 32,
    },

    title: {
        fontSize: 30,
        fontWeight: "900",
        color: "#18181b",
        marginBottom: 10,
        textAlign: "center",
    },

    desc: {
        maxWidth: 300,
        textAlign: "center",
        fontSize: 15,
        lineHeight: 23,
        color: "#71717a",
        marginBottom: 28,
    },

    inputGroup: {
        width: "100%",
        marginBottom: 4,
    },

    label: {
        fontSize: 14,
        fontWeight: "700",
        color: "#3f3f46",
        marginBottom: 8,
    },

    input: {
        width: "100%",
        height: 56,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "#e4e4e7",
        backgroundColor: "#f8f8f6",
        paddingHorizontal: 16,
        fontSize: 15,
        color: "#111",
    },

    button: {
        marginTop: 18,
        width: "100%",
        height: 56,
        borderRadius: 16,
        backgroundColor: "#18181b",
        justifyContent: "center",
        alignItems: "center",
    },

    buttonDisabled: {
        backgroundColor: "#d4d4d8",
    },

    buttonText: {
        color: "#ffffff",
        fontSize: 16,
        fontWeight: "800",
    },

    buttonTextDisabled: {
        color: "#71717a",
    },

    backLogin: {
        marginTop: 22,
        fontSize: 15,
        fontWeight: "700",
        color: "#4f46e5",
        textAlign: "center",
    },
});