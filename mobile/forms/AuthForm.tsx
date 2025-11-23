import Button from "@/components/ui/Button";
import Header from "@/components/ui/Header";
import Input from "@/components/ui/Input";
import Container from "@/components/ui/layout/Container";
import RowContainer from "@/components/ui/layout/RowContainer";
import { useState } from "react";
import { Alert, ImageBackground, ScrollView, StyleSheet } from "react-native";
import { z } from "zod";
import { ThemedText } from "@/components/ThemedText";

type AuthMode = 'login' | 'forgotPass' | 'signUp';

interface AuthFormProps {
    isLogin?: boolean; // kept for backwards compatibility
    initialMode?: AuthMode;
    onSignup?: (email: string, pass: string) => void;
    onLogin?: (email: string, pass: string) => void;
    onCancel?: () => void;
    onForgotPassword?: (email?: string) => Promise<void>;
}

export default function AuthForm(props: AuthFormProps) {
    const { onSignup, onLogin, onForgotPassword } = props;
    const initialMode: AuthMode = props.initialMode ?? (props.isLogin ? 'login' : 'signUp');
    const [mode, setMode] = useState<AuthMode>(initialMode);
    const [fname, setFName] = useState<string>();
    const [lname, setLName] = useState<string>();
    const [phone, setPhone] = useState<string>();
    const [email, setEmail] = useState<string>();
    const [confirmEmail, setConfirmEmail] = useState<string>();
    const [password, setPassword] = useState<string>();
    const [confirmPassword, setConfirmPassword] = useState<string>();
    const [errors, setErrors] = useState<Record<string, string>>({});

    const signupSchema = z
        .object({
            fname: z.string().min(1, "First name is required"),
            lname: z.string().min(1, "Last name is required"),
            phone: z
                .string()
                .optional()
                .refine((v) => !v || v.trim().length >= 7, {
                    message: "Phone number is too short",
                }),
            email: z.string().email("Invalid email"),
            confirmEmail: z.string(),
            password: z.string().min(6, "Password must be at least 6 characters"),
            confirmPassword: z.string(),
        })
        .refine((d) => d.email === d.confirmEmail, {
            path: ["confirmEmail"],
            message: "Emails do not match",
        })
        .refine((d) => d.password === d.confirmPassword, {
            path: ["confirmPassword"],
            message: "Passwords do not match",
        });

    const loginSchema = z.object({
        email: z.string().email("Invalid email"),
        password: z.string().min(6, "Password must be at least 6 characters"),
    });

    const onSubmit = () => {
        // Clear previous errors
        setErrors({});

        if (mode === 'signUp') {
            const parse = signupSchema.safeParse({
                fname: fname ?? "",
                lname: lname ?? "",
                phone: phone ?? undefined,
                email: email ?? "",
                confirmEmail: confirmEmail ?? "",
                password: password ?? "",
                confirmPassword: confirmPassword ?? "",
            });

            if (!parse.success) {
                const next: Record<string, string> = {};
                parse.error.issues.forEach((e: z.ZodIssue) => {
                    const key = e.path?.[0] as string | undefined;
                    if (key) next[key] = e.message;
                });
                setErrors(next);
                return;
            }

            if (onSignup) {
                onSignup(parse.data.email, parse.data.password);
            }
        } else {
            if (mode === 'login') {
                const parse = loginSchema.safeParse({
                    email: email ?? "",
                    password: password ?? "",
                });

                if (!parse.success) {
                    const next: Record<string, string> = {};
                    parse.error.issues.forEach((e: z.ZodIssue) => {
                        const key = e.path?.[0] as string | undefined;
                        if (key) next[key] = e.message;
                    });
                    setErrors(next);
                    return;
                }

                if (onLogin) {
                    onLogin(parse.data.email, parse.data.password);
                }
            } else if (mode === 'forgotPass') {
                // validate only email
                const parse = z.string().email("Invalid email").safeParse(email ?? "");
                if (!parse.success) {
                    setErrors({ email: parse.error.issues[0].message });
                    return;
                }
                // call handler if provided (pass email)
                if (onForgotPassword) {
                    onForgotPassword(parse.data)
                        .then(() => {
                            Alert.alert(
                                'Password Reset',
                                'If an account with that email exists, password reset instructions have been sent.'
                            );
                        })
                        .catch(() => {
                            Alert.alert(
                                'Error',
                                'There was an error sending password reset instructions. Please try again later.'
                            );
                        });
                }
                // otherwise, stay on the form — caller can handle next steps
            }
        }
    }

    const onSwitch = () => {
        setErrors({});
        // toggle between login and signUp; if currently forgotPass go to login
        setMode(mode === 'login' ? 'signUp' : 'login');
    }

    return (
        <Container bgImage={require('../assets/images/background2.png')} containerStyle={styles.containerPadding}>
            <Header
                title={mode === 'signUp' ? 'Sign Up' : mode === 'forgotPass' ? 'Reset Password' : 'Login'}
                titleStyle={styles.headerTitle}
            />

            <ScrollView contentContainerStyle={styles.scrollContent} style={styles.scroll}>
                {mode === 'signUp' && (
                    <>
                        <Input text={fname} label="First Name" onChange={(txt) => setFName(txt)} error={errors.fname} />
                        <Input text={lname} label="Last Name" onChange={(txt) => setLName(txt)} error={errors.lname} />
                        <Input text={phone} label="Phone Number" onChange={(txt) => setPhone(txt)} error={errors.phone} />
                    </>
                )}

                <Input text={email} label="Email" onChange={(txt) => setEmail(txt)} error={errors.email} />
                {mode === 'signUp' && (
                    <Input text={confirmEmail} label="Confirm Email" onChange={(txt) => setConfirmEmail(txt)} error={errors.confirmEmail} />
                )}

                {mode !== 'forgotPass' && (
                    <Input text={password} isPassword={true} label="Password" onChange={(txt) => setPassword(txt)} error={errors.password} />
                )}

                {mode === 'forgotPass' ? (
                    <ThemedText style={styles.forgotInfo}>
                        Enter your email and we'll send password reset instructions.
                    </ThemedText>
                ) : (
                    mode === 'login' && (
                        <ThemedText type="link" onPress={() => setMode('forgotPass')} style={styles.forgotLink}>
                            Forgot password?
                        </ThemedText>
                    )
                )}

                {mode === 'signUp' && (
                    <Input text={confirmPassword} isPassword={true} label="Confirm Password" onChange={(txt) => setConfirmPassword(txt)} error={errors.confirmPassword} />
                )}
            </ScrollView>

            <RowContainer containerStyle={{ paddingTop: mode === 'signUp' ? -40 : 100, height: 10 }}>
                <Button title={mode === 'signUp' ? 'Sign Up' : mode === 'forgotPass' ? 'Reset' : 'Login'} type="submit" onPress={onSubmit} />
                <Button
                    title={mode === 'signUp' ? 'Login' : mode === 'forgotPass' ? 'Back to Login' : 'Sign Up'}
                    type="submit"
                    size="small"
                    isLink={true}
                    onPress={onSwitch}
                />
            </RowContainer>
        </Container>
    );
}

const styles = StyleSheet.create({
    header: {
        paddingTop: 50
    },
    containerPadding: {
        paddingVertical: 50,
    },
    headerTitle: {
        color: 'white'
    },
    scrollContent: { 
        flex: 1, 
        alignItems: 'center', 
        justifyContent: 'center',  
        top: 70, 
        paddingBottom: 70
    },
    scroll: {
        width: '100%', 
        height: '50%', 
        backgroundColor: 'rgba(0,0,0)'
    },
    forgotInfo: {
        width: '80%',
        textAlign: 'left',
        marginTop: 8,
        paddingHorizontal: 8,
    },
    forgotLink: {
        width: '80%',
        textAlign: 'right',
        marginTop: 8,
    },
    rowContainer: {
        height: 10,
    }
})