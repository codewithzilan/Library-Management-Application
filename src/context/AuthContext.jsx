import React, { createContext, useContext } from "react";
import { initializeApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAgcKNLrtBBhJAPiFTUqnPB5N2yMRGFZxU",
  authDomain: "library-management-6fc4d.firebaseapp.com",
  projectId: "library-management-6fc4d",
  storageBucket: "library-management-6fc4d.firebasestorage.app",
  messagingSenderId: "286447126745",
  appId: "1:286447126745:web:a9a3137cd6bcda9c4896c8",
  measurementId: "G-P7QFJ3Q9XF"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const signUp = async (email, password) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      return userCredential.user;
    } catch (error) {
      console.error("Signup error:", error.message);
      throw error;
    }
  };

  const login = async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );
      return userCredential.user;
    } catch (error) {
      console.error("Login error:", error.message);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout error:", error.message);
      throw error;
    }
  };

  return (
    <AuthContext.Provider value={{ login, signUp, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
