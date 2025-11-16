import { StyleSheet } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import Button from '@/components/ui/Button';
import { Redirect, router } from 'expo-router';

import { useClerk, useAuth } from '@clerk/clerk-expo';
import React, { useState } from 'react';
import { User } from 'firebase/auth'; 
import { useFBAuth } from '@/hooks/useFBAuth';
import AppHeader from '@/components/AppHeader';
export default function HomeScreen() {
  
  const { signOut } = useClerk();
  const { isSignedIn } = useAuth();
  const { isLoggedIn } = useFBAuth();

  const [currentUser, setCurrentUser] = useState<User | null>(null);


  if ((process.env.EXPO_PUBLIC_AUTH_PROVIDER === "clerk" && !isSignedIn) ||
    (process.env.EXPO_PUBLIC_AUTH_PROVIDER === "firebase" && !isLoggedIn)){
      return <Redirect href={'/(auth)/sign-in'}/>
  }

  return (
    <AppHeader headerBgColor={{ light: 'lightblue', dark: 'gray' }} showMenu={true} >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title" style={{ paddingHorizontal: 0}}>{currentUser ? `Hello ${currentUser.email}` : 'Login'}</ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Press the button to start your order</ThemedText>
        <Button title='Order' type="submit" onPress={()=>router.navigate('/order/createOrder')}/>
      </ThemedView>
    </AppHeader>
  )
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
