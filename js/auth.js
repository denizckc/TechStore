import { firebaseReady } from './firebase.js';
import { toast } from './navigation.js';

let unsubscribe = null;
export function friendlyAuthError(error) {
  const code = error?.code || '';
  const messages = {
    'auth/unauthorized-domain': 'This domain is not authorized. Add this hostname in Firebase Console → Authentication → Settings → Authorized domains.',
    'auth/operation-not-allowed': 'This sign-in method is disabled. Enable Email/Password or Google in Firebase Console → Authentication → Sign-in method.',
    'auth/popup-closed-by-user': 'The Google sign-in window was closed before sign-in finished.',
    'auth/popup-blocked': 'Your browser blocked the sign-in window. Allow pop-ups for this site and try again.',
    'auth/cancelled-popup-request': 'Another sign-in window is already open. Finish it or try again.',
    'auth/email-already-in-use': 'An account already uses this email. Try signing in instead.',
    'auth/invalid-email': 'Enter a valid email address.',
    'auth/weak-password': 'Choose a password with at least 6 characters.',
    'auth/invalid-credential': 'Email or password is incorrect.',
    'auth/network-request-failed': 'Network connection failed. Check your connection and retry.'
  };
  return messages[code] || `Sign-in could not be completed. ${error?.message || 'Check Firebase setup and try again.'}`;
}
export async function observeAuth(callback) {
  try { const { auth, sdk } = await firebaseReady; unsubscribe?.(); unsubscribe = sdk.onAuthStateChanged(auth, callback, error => callback(null, error)); return unsubscribe; }
  catch (error) { callback(null, error); return () => {}; }
}
export async function registerEmail(email, password, name='') { const {auth,sdk}=await firebaseReady; const credential=await sdk.createUserWithEmailAndPassword(auth,email,password); if(name.trim()) await sdk.updateProfile(credential.user,{displayName:name.trim()}); return credential; }
export async function loginEmail(email, password) { const {auth,sdk}=await firebaseReady; return sdk.signInWithEmailAndPassword(auth,email,password); }
export async function loginGoogle() {
  const {auth,sdk}=await firebaseReady; const provider=new sdk.GoogleAuthProvider(); provider.setCustomParameters({prompt:'select_account'});
  try { return await sdk.signInWithPopup(auth,provider); }
  catch(error) {
    if (['auth/popup-blocked','auth/operation-not-supported-in-this-environment'].includes(error?.code)) return sdk.signInWithRedirect(auth,provider);
    throw error;
  }
}
export async function logout() { const {auth,sdk}=await firebaseReady; return sdk.signOut(auth); }
export function showAuthMessage(message, success=false) { const box=document.querySelector('#auth-status'); if(!box)return; box.textContent=message; box.classList.toggle('success',success); box.classList.remove('hidden'); }
