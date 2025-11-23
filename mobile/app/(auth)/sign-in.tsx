import { useSignIn } from '@clerk/clerk-expo'
import { useRouter } from 'expo-router'
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { useFBAuth } from '@/hooks/useFBAuth'
import AuthForm from '@/forms/AuthForm';

export default function Page() {
  const { signIn, setActive, isLoaded } = useSignIn();
  const router = useRouter();
  const { login, resetPassword } = useFBAuth();

  const [emailAddress, setEmailAddress] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  
  const onSignInPress = async () => {
    if (!isLoaded) return

    // Start the sign-in process using the email and password provided
    try {
      if(process.env.EXPO_PUBLIC_AUTH_PROVIDER === "clerk") {
        const signInAttempt = await signIn.create({
          identifier: emailAddress,
          password,
        })

        // If sign-in process is complete, set the created session as active
        // and redirect the user
        if (signInAttempt.status === 'complete') {
          await setActive({ session: signInAttempt.createdSessionId })
          router.replace('/')
        } else {
          // If the status isn't complete, check why. User might need to
          // complete further steps.
          console.error(JSON.stringify(signInAttempt, null, 2))
        }
      } else {
        await login(emailAddress, password);
        router.replace('/');
      }
    } catch (err: any) {
      // See https://clerk.com/docs/custom-flows/error-handling
      // for more info on error handling
      if(err?.errors[0]?.longMessage){
        Alert.alert(err?.errors[0]?.longMessage)
      }
      console.error(JSON.stringify(err, null, 2))
    }
  }

  // async helper for login
  const handleLoginAsync = async (email: string, password: string) => {
    if (!isLoaded) {
      return
    }

    try {
      if (process.env.EXPO_PUBLIC_AUTH_PROVIDER === "clerk") {
        const signInAttempt = await signIn?.create({ identifier: email, password })
        if (signInAttempt && signInAttempt.status === 'complete') {
          await setActive({ session: signInAttempt && signInAttempt.createdSessionId })
          router.replace('/')
        } else {
          console.error(JSON.stringify(signInAttempt, null, 2))
        }
      } else {
        await login(email, password)
        router.replace('/')
      }
    } catch (err: any) {
      if (err?.errors?.[0]?.longMessage) {
        Alert.alert(err?.errors[0]?.longMessage)
      }
      console.error(JSON.stringify(err, null, 2))
    }
  }

  // wrapper matching AuthForm's expected signature: (email: string, pass: string) => void
  const handleLogin = (email: string, password: string) => {
    void handleLoginAsync(email, password)
  }
  // async helper for forgot password
  const handleForgotPasswordAsync = async (email?: string) => {
    if (!email) return
    try {
      if (process.env.EXPO_PUBLIC_AUTH_PROVIDER === "clerk") {
        // Handle forgot password flow with Clerk
      } else {
        await resetPassword(email)
        router.replace('/')
      }
    } catch (err: any) {
      if (err?.errors?.[0]?.longMessage) {
        Alert.alert(err?.errors[0]?.longMessage)
      }
      console.error(JSON.stringify(err, null, 2))
    }
  }

  // wrapper matching AuthForm's expected signature: (email?: string) => void
  const handleForgotPassword = async (email?: string) => {
    await handleForgotPasswordAsync(email)
  }
  return (<AuthForm 
              onLogin={handleLogin} 
              onForgotPassword={handleForgotPassword}
              onSignup={() => router.navigate('/(auth)/sign-up')} isLogin={true}/>)
}