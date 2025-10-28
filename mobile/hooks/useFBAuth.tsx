import React, { createContext, useContext, useEffect, useState } from "react";
import { 
  User, 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut,
  sendEmailVerification,
  sendPasswordResetEmail
} from "firebase/auth";
import { authFB } from '../config/firebaseConfig';

type AuthContextType = {
  user: User | null;
  isLoaded: boolean;
  isLoggedIn: boolean;
  signUp: (email: string, password: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  signOutUser: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const FBAuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(authFB, (firebaseUser) => {
      setUser(firebaseUser);
      setIsLoaded(true);
    });
    return unsubscribe;
  }, []);

  const signUp = async (email: string, password: string) => {
    const { user } = await createUserWithEmailAndPassword(authFB, email, password);
    await sendEmailVerification(user);
  };

  const signIn = async (email: string, password: string) => {
    await signInWithEmailAndPassword(authFB, email, password);
  };

  const login = async (email: string, password: string) => {
    await signInWithEmailAndPassword(authFB, email, password);
  };

  const signOutUser = async () => {
    await signOut(authFB);
  };

  const resetPassword = async (email: string) => {
    await sendPasswordResetEmail(authFB, email);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoaded,
        isLoggedIn: !!user,
        signUp,
        signIn,
        login,
        signOutUser,
        resetPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useFBAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
