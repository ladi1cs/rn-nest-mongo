import { authFB } from '../config/firebaseConfig';

import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut,
    User, // Import User type
    Auth, // Import Auth type
} from 'firebase/auth';

import { FirebaseError } from 'firebase/app'; // <--- Change this line!

// --- User Registration ---
export async function registerUser(email: string, password: string): Promise<User> {
    try {
        const userCredential = await createUserWithEmailAndPassword(authFB, email, password);
        const user: User = userCredential.user;
        console.log('User registered:', user.email);
        return user;
    } catch (error: any) { // Type 'any' for initial catch, then refine
        if (error instanceof FirebaseError) {
            const errorCode: string = error.code;
            const errorMessage: string = error.message;
            console.error('Registration error:', errorCode, errorMessage);
            // You can handle specific Firebase auth error codes here
            // e.g., if (errorCode === 'auth/email-already-in-use') { ... }
        } else {
            console.error('An unexpected error occurred during registration:', error);
        }
        throw error; // Re-throw to handle in UI
    }
}

// --- User Login ---
export async function loginUser(email: string, password: string): Promise<User> {
    try {
        const userCredential = await signInWithEmailAndPassword(authFB, email, password);
        const user: User = userCredential.user;
        console.log('User logged in:', user.email);
        return user;
    } catch (error: any) {
        if (error instanceof FirebaseError) {
            const errorCode: string = error.code;
            const errorMessage: string = error.message;
            console.error('Login error:', errorCode, errorMessage);
            // e.g., if (errorCode === 'auth/wrong-password') { ... }
        } else {
            console.error('An unexpected error occurred during login:', error);
        }
        throw error;
    }
}

// --- Listen for Authentication State Changes (e.g., in App.tsx) ---
// Callback will receive a User object or null if signed out
export function setupAuthListener(callback: (user: User | null) => void): () => void {
    const unsubscribe = onAuthStateChanged(authFB, (user: User | null) => {
        if (user) {
            console.log('User state changed: Signed In', user.email);
        } else {
            console.log('User state changed: Signed Out');
        }
        callback(user);
    });
    return unsubscribe; // Return the unsubscribe function
}

// --- User Logout ---
export async function logoutUser(): Promise<void> {
    try {
        await signOut(authFB);
        console.log('User logged out successfully.');
    } catch (error: any) {
        if (error instanceof FirebaseError) {
            console.error('Logout error:', error.code, error.message);
        } else {
            console.error('An unexpected error occurred during logout:', error);
        }
        throw error;
    }
}
