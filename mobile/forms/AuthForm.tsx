import Button from "@/components/ui/Button";
import Header from "@/components/ui/Header";
import Input from "@/components/ui/Input";
import Container from "@/components/ui/layout/Container";
import RowContainer from "@/components/ui/layout/RowContainer";
import { useState } from "react";
import { ImageBackground, ScrollView, StyleSheet } from "react-native";

interface AuthFormProps {
    isLogin?: boolean;
    onSignup?: (email: string, pass: string) => void;
    onLogin?: (email: string, pass: string) => void;
    onCancel?: () => void;
}

export default function AuthForm(props: AuthFormProps) {
    const { onSignup, onLogin, onCancel, isLogin } = props;
    const [isSignUp, setIsSignUp] = useState<boolean>(!isLogin);
    const [fname, setFName] = useState<string>();
    const [lname, setLName] = useState<string>();
    const [phone, setPhone] = useState<string>();
    const [email, setEmail] = useState<string>();
    const [confirmEmail, setConfirmEmail] = useState<string>();
    const [password, setPassword] = useState<string>();
    const [confirmPassword, setConfirmPassword] = useState<string>();

    const onSubmit = () => {
        if (isSignUp) {
            onSignup && onSignup(email, password)
        }
        else {
            onLogin && onLogin(email, password)
        }
    }

    const onSwitch = () => {
        if (!isSignUp) {
            onSignup && onSignup(email, password)
        }
        else {
            onLogin && onLogin(email, password)
        }
    }

    return (
         <Container bgImage={require('../assets/images/background2.png')}
            containerStyle={{paddingVertical: 50}}>
            <Header title={isSignUp ? 'Sign Up' : 'Login'} titleStyle={{color:'white'}}/>
            <ScrollView 
                contentContainerStyle={styles.scrollContent} 
                style={styles.scroll}
            >
                { isSignUp && <>
                <Input text={fname} label="First Name" onChange={(txt) => setFName(txt)} />
                <Input text={lname} label="Last Name" onChange={(txt) => setLName(txt)} />
                <Input text={phone} label="Phone Number" onChange={(txt) => setPhone(txt)} />
                </>}

                <Input text={email} label="Email" onChange={(txt) => setEmail(txt)} />
                { isSignUp && <Input text={confirmEmail} label="Confirm Email" onChange={(txt) => setConfirmEmail(txt)} />}
                <Input text={password} isPassword={true} label="Password" onChange={(txt) => setPassword(txt)} />
                { isSignUp && <Input text={confirmPassword} isPassword={true} label="Confirm Password" onChange={(txt) => setConfirmPassword(txt)} />}
            </ScrollView>
            <RowContainer containerStyle={{ paddingTop: !isSignUp ? 100 : -40, height: 10 }}>
                <Button 
                    title={isSignUp ? 'Sign Up' : 'Login'} 
                    type="submit" 
                    onPress={onSubmit} />
                {/* {onCancel && <Button title='Cancel' onPress={onCancel} />} */}            
                <Button 
                    title={!isSignUp ? 'Sign Up' : 'Login'} 
                    type='submit' 
                    size='small' 
                    isLink={true} 
                //    onPress={() => setIsSignUp(!isSignUp)}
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
    }        
})