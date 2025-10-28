import * as React from 'react'
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { useSignUp } from '@clerk/clerk-expo'
import { Link, useNavigation, useRouter } from 'expo-router'
import { registerUser } from '@/utils/authFB'
import AuthForm from '@/forms/AuthForm'

export default function SignUpScreen() {
  const { isLoaded, signUp, setActive } = useSignUp()
  const router = useRouter()

  // const [emailAddress, setEmailAddress] = React.useState('')
  // const [password, setPassword] = React.useState('')
  const [pendingVerification, setPendingVerification] = React.useState(false)
  const [code, setCode] = React.useState('')

  // Handle submission of sign-up form
  const onSignUpPress = async (emailAddress: string, password: string) => {
    if (!isLoaded) return

    // console.log(emailAddress, password)
   
    // const navigation = useNavigation();

    // React.useLayoutEffect(() => {
    //   navigation.setOptions({
    //     headerTitle: '',
    //     headerLeft: () => null,
    //     headerBackTitleVisible: false,
    //   });
    // }, [navigation]);
    // Start sign-up process using email and password provided
    try {
      if(process.env.EXPO_PUBLIC_AUTH_PROVIDER === "clerk"){
       
        await signUp.create({ emailAddress, password })

        // Send user an email with verification code
        await signUp.prepareEmailAddressVerification({ strategy: 'email_code' })

        // Set 'pendingVerification' to true to display second form
        // and capture OTP code
        setPendingVerification(true)
      } else {
        await registerUser(emailAddress, password);
        //router.replace('/');
        router.navigate('/(auth)/sign-in')
      }
    } catch (err) {
      // See https://clerk.com/docs/custom-flows/error-handling
      // for more info on error handling
      console.error(JSON.stringify(err, null, 2))
    }
  }

  // Handle submission of verification form
  const onVerifyPress = async () => {
    if (!isLoaded) return

    try {
      // Use the code the user provided to attempt verification
      const signUpAttempt = await signUp.attemptEmailAddressVerification({
        code,
      })

      // If verification was completed, set the session to active
      // and redirect the user
      if (signUpAttempt.status === 'complete') {
        await setActive({ session: signUpAttempt.createdSessionId })
        router.replace('/')
      } else {
        // If the status is not complete, check why. User may need to
        // complete further steps.
        console.error(JSON.stringify(signUpAttempt, null, 2))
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

  if (pendingVerification) {
    return (
      <>
        <Text>Verify your email</Text>
        <TextInput
          value={code}
          placeholder="Enter your verification code"
          onChangeText={(code) => setCode(code)}
        />
        <TouchableOpacity onPress={onVerifyPress}>
          <Text>Verify</Text>
        </TouchableOpacity>
      </>
    )
  }
 
  return (<AuthForm onSignup={onSignUpPress} onLogin={() => router.navigate('/(auth)/sign-in')} isLogin={false}/>)

  // return (
  //   <View>
  //     <>
  //       <Text>Sign up</Text>
  //       <TextInput
  //         autoCapitalize="none"
  //         value={emailAddress}
  //         placeholder="Enter email"
  //         onChangeText={(email) => setEmailAddress(email)}
  //       />
  //       <TextInput
  //         value={password}
  //         placeholder="Enter password"
  //         secureTextEntry={true}
  //         onChangeText={(password) => setPassword(password)}
  //       />
  //       <TouchableOpacity onPress={onSignUpPress}>
  //         <Text>Continue</Text>
  //       </TouchableOpacity>
  //       <View style={{ display: 'flex', flexDirection: 'row', gap: 3 }}>
  //         <Text>Already have an account?</Text>
  //         <Link href="/sign-in">
  //           <Text>Sign in</Text>
  //         </Link>
  //       </View>
  //     </>
  //   </View>
  // )
}