import { useAuth, useClerk } from '@clerk/clerk-expo';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useFBAuth } from './useFBAuth';
import { logoutUser } from '@/utils/authFB';

export default function useLogout () {
  const { signOut } = useClerk();
  const router = useRouter();
  const { isSignedIn } = useAuth();
  const { isLoggedIn } = useFBAuth();

  const [error, setError] = useState<string | null>(null);

  const onLogout = async () => {
    try {
      setError(null);
      if (process.env.EXPO_PUBLIC_AUTH_PROVIDER === "clerk" && !isSignedIn) {
        await signOut();
      }
      else {
        await logoutUser();
      }
      router.navigate("/(auth)/sign-in");
    } catch (e: any) {
      setError(e.message || "Login failed.");
    }
  };

  return {
    onLogout,
    error
  }
}