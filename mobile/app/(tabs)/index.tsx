import { StyleSheet, View, Text } from 'react-native';
import api from '@/api';
import { HelloWave } from '@/components/HelloWave';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import Button from '@/components/ui/Button';
import { Redirect, router } from 'expo-router';

import { SignedIn, SignedOut, useUser, useClerk, useAuth } from '@clerk/clerk-expo';
import { Link } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { User } from 'firebase/auth'; 
import { loginUser, logoutUser, setupAuthListener } from '@/utils/authFB';
import Login from '@/forms/Login';
import RowContainer from '@/components/ui/layout/RowContainer';
import Container from '@/components/ui/layout/Container';
import AuthForm from '@/forms/AuthForm';
import { useFBAuth } from '@/hooks/useFBAuth';
//import useFBAuth from '@/hooks/useFBAuth';
//import { setupAuthListener, logoutUser } from './authService'; // Import the listener and any auth actions

export default function HomeScreen() {
  
  //const { user } = useUser();
  const { signOut } = useClerk();
  const { isSignedIn } = useAuth();
  const { isLoggedIn } = useFBAuth();

  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true); // To show a loading spinner initially
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // // 1. Setup the listener when the component mounts
    // const unsubscribe = setupAuthListener((user) => {
    //   setCurrentUser(user); // Update the state with the current user
    //   setIsLoading(false); // Once we know the auth state, stop loading
    //   console.log('==== HomeScreen', {user});
    // });

    // // 2. Return a cleanup function for when the component unmounts
    // return () => {
    //   console.log('Cleaning up auth listener...');
    //   unsubscribe(); // Unsubscribe to prevent memory leaks
    // };
  }, []); // The empty dependency array ensures this effect runs only once on mount


  useEffect(() => {
    //console.log('==== HomeScreen.useEffect', {currentUser});
  },[currentUser])

  useEffect(() => {
    //console.log('==== HomeScreen.useEffect', {isLoggedIn});
  },[isLoggedIn])

  if ((process.env.EXPO_PUBLIC_AUTH_PROVIDER === "clerk" && !isSignedIn) ||
  //(process.env.EXPO_PUBLIC_AUTH_PROVIDER === "firebase" && !currentUser)){
    (process.env.EXPO_PUBLIC_AUTH_PROVIDER === "firebase" && !isLoggedIn)){
    console.log('==== HomeScreen. Back to sign-in',{ isLoggedIn, isSignedIn, currentUser});
    //router.navigate('/(auth)/sign-in')
    return <Redirect href={'/(auth)/sign-in'}/>
  }

  const handleLogin = async (email: string, password: string) => {
    try {
      setError(null);
      await loginUser(email, password);
    } catch (e: any) {
      setError(e.message || "Login failed.");
    }
  };

  const handleLogout = async () => {
    try {
      setError(null);
      if (process.env.EXPO_PUBLIC_AUTH_PROVIDER === "clerk" && !isSignedIn) {
        await signOut();
      }
      else {
        await logoutUser();
      }
    } catch (e: any) {
      setError(e.message || "Login failed.");
    }
  };
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: 'lightgray', dark: 'gray' }}
      headerImage={<View/>}>
     <ThemedView style={styles.titleContainer}>
        <ThemedText type="title" style={{ paddingHorizontal: 0}}>{currentUser ? `Hello ${currentUser.email}` : 'Login'}</ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Press the button to start your order</ThemedText>
        <Button title='Order' type="submit" onPress={()=>router.navigate('/order/createOrder')}/>
        {/* <Button title='Sign In' type="submit" onPress={()=>router.navigate('/(auth)/sign-in')}/> */}
        <Button title='Sign Out' type="submit" onPress={handleLogout}/>
      </ThemedView>
     
    </ParallaxScrollView>
  );
  // return (
  //   <ParallaxScrollView
  //     headerBackgroundColor={{ light: 'lightgray', dark: 'gray' }}
  //     headerImage={<View/>}>
  //     { currentUser && <ThemedView style={styles.titleContainer}>
  //       <ThemedText type="title" style={{ paddingHorizontal: 0}}>{currentUser ? `Hello ${currentUser.email}` : 'Login'}</ThemedText>
  //     </ThemedView>}
  //     {currentUser ? <ThemedView style={styles.stepContainer}>
  //       <ThemedText type="subtitle">Press the button to start your order</ThemedText>
  //       <Button title='Order' type="submit" onPress={()=>router.navigate('/order/createOrder')}/>
  //       {/* <Button title='Sign In' type="submit" onPress={()=>router.navigate('/(auth)/sign-in')}/> */}
  //       <Button title='Sign Out' type="submit" onPress={handleLogout}/>
  //     </ThemedView>
  //     :
  //     // <Login onLogin={handleLogin}></Login>
  //     <AuthForm onLogin={handleLogin} onSignup={handleLogin}/>
  //     }
  //   </ParallaxScrollView>
  // );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
    flex: 1,    
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepContainer: {
    gap: 8,
    marginTop: 80,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
