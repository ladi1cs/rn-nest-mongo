import { useSignIn } from '@clerk/clerk-expo'
import { useRouter } from 'expo-router'
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { useFBAuth } from '@/hooks/useFBAuth'
import AuthForm from '@/forms/AuthForm';

export default function Page() {
  const { signIn, setActive, isLoaded } = useSignIn();
  const router = useRouter();
  const { login } = useFBAuth();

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

  const handleLogin = async (email: string, password: string) => {
    if (!isLoaded) {
      return
    }

    // Start the sign-in process using the email and password provided
    try {
      if(process.env.EXPO_PUBLIC_AUTH_PROVIDER === "clerk") {
        const signInAttempt = await signIn?.create({
          identifier: email,
          password,
        })

        // If sign-in process is complete, set the created session as active
        // and redirect the user
        if (signInAttempt && signInAttempt.status === 'complete') {
          await setActive({ session: signInAttempt && signInAttempt.createdSessionId })
          router.replace('/')
        } else {
          // If the status isn't complete, check why. User might need to
          // complete further steps.
          console.error(JSON.stringify(signInAttempt, null, 2))
        }
      } else {
        await login(email, password);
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
  };

  return (<AuthForm onLogin={handleLogin} onSignup={() => router.navigate('/(auth)/sign-up')} isLogin={true}/>)
  return (
    <View>
      
      {/* <Text>Sign in</Text>
      <TextInput
        autoCapitalize="none"
        value={emailAddress}
        placeholder="Enter email"
        onChangeText={(emailAddress) => setEmailAddress(emailAddress)}
      />
      <TextInput
        value={password}
        placeholder="Enter password"
        secureTextEntry={true}
        onChangeText={(password) => setPassword(password)}
      />
      <TouchableOpacity onPress={onSignInPress}>
        <Text>Continue</Text>
      </TouchableOpacity>
      <View style={{ display: 'flex', flexDirection: 'row', gap: 3 }}>
        <Text>Don't have an account?</Text>
        <Link href="/sign-up">
          <Text>Sign up</Text>
        </Link>
      </View> */}
    </View>
  )
}