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
import React from 'react';

export default function HomeScreen() {
  
  //const { user } = useUser();
  const { signOut } = useClerk();
  const { isSignedIn } = useAuth()

  if (!isSignedIn) {
    //router.navigate('/(auth)/sign-in')
    return <Redirect href={'/(auth)/sign-in'}/>
  }
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: 'lightgray', dark: 'gray' }}
      headerImage={<View/>
      
       }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Welcome to 1CS App!</ThemedText>
        <HelloWave />
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Press the button to start your order</ThemedText>
        <Button title='Order' type="submit" onPress={()=>router.navigate('/order/createOrder')}/>
        {/* <Button title='Sign In' type="submit" onPress={()=>router.navigate('/(auth)/sign-in')}/> */}
        <Button title='Sign Out' type="submit" onPress={() => signOut()}/>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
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
