// The Firebase web configuration is public client configuration. Protect the project
// with Firebase Console API restrictions and appropriate Security Rules.
const version = '10.14.1';
const appUrl = `https://www.gstatic.com/firebasejs/${version}/firebase-app.js`;
const authUrl = `https://www.gstatic.com/firebasejs/${version}/firebase-auth.js`;
let sharedAuth = null;
let initialized = false;

const firebaseConfig = {
  apiKey: 'AIzaSyB91R9W9ju_phDDbQxsxqBxNU-1gBYuTxs',
  authDomain: 'techstore-f937d.firebaseapp.com',
  projectId: 'techstore-f937d',
  storageBucket: 'techstore-f937d.firebasestorage.app',
  messagingSenderId: '982481935310',
  appId: '1:982481935310:web:7d7ac75c63a82d8473299f',
  measurementId: 'G-D31JPXNZQ3'
};

export const firebaseReady = Promise.all([import(appUrl), import(authUrl)]).then(([appSdk, authSdk]) => {
  if (!initialized) {
    const app = appSdk.initializeApp(firebaseConfig);
    sharedAuth = authSdk.getAuth(app);
    initialized = true;
  }
  return { auth: sharedAuth, sdk: authSdk };
}).catch(error => {
  const wrapped = new Error(`Firebase could not be initialized. Check your internet connection and Firebase setup. (${error.message})`);
  wrapped.cause = error;
  throw wrapped;
});

// Live binding: consumers can share the initialized auth instance after firebaseReady resolves.
export { sharedAuth as auth };
