import { auth } from './firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';

// Inscription
export const registerUser = async (email, password) => {
  return await createUserWithEmailAndPassword(auth, email, password);
}

// Connexion
export const loginUser = async (email, password) => {
  return await signInWithEmailAndPassword(auth, email, password);
}
