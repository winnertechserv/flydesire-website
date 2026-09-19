import { initializeApp, getApps } from 'https://www.gstatic.com/firebasejs/11.7.1/firebase-app.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/11.7.1/firebase-firestore.js';
import { getAuth, GoogleAuthProvider } from 'https://www.gstatic.com/firebasejs/11.7.1/firebase-auth.js';
import { initializeAppCheck, ReCaptchaV3Provider } from 'https://www.gstatic.com/firebasejs/11.7.1/firebase-app-check.js';

const firebaseConfig = {
  apiKey: "AIzaSyBcDgN2NOuz561PPXaR0CrBgoLqAMRcj04",
  authDomain: "flydesire-46539.firebaseapp.com",
  projectId: "flydesire-46539",
  storageBucket: "flydesire-46539.firebasestorage.app",
  messagingSenderId: "592714797182",
  appId: "1:592714797182:web:64170be6d9362ecf29482f",
  measurementId: "G-SX5NLJSN8V"
};

// reCAPTCHA v3 site key, shared by the contact form and App Check.
export const RECAPTCHA_SITE_KEY = '6LfV7eksAAAAAI-ActnEAQ-s4HL-qGQPIFrN-b2f';

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);

// App Check is what actually keeps unauthenticated writes (leads, profiles) honest —
// the rules can only check shape, not who is calling.
//
// Set this to true only AFTER the App Check API is enabled and the web app is
// registered in the Firebase console (DEPLOYMENT.md step 4). Until then the SDK
// retries a token exchange that answers 403, which puts a handful of failed
// requests and console errors on every page load for every visitor.
const APP_CHECK_ENABLED = false;
const isLocal = ['localhost', '127.0.0.1', '::1'].includes(self.location.hostname);
if (APP_CHECK_ENABLED && isLocal) {
  // Lets the emulator and local previews obtain a debug token instead of a real attestation.
  self.FIREBASE_APPCHECK_DEBUG_TOKEN = true;
}
try {
  if (APP_CHECK_ENABLED) initializeAppCheck(app, {
    provider: new ReCaptchaV3Provider(RECAPTCHA_SITE_KEY),
    isTokenAutoRefreshEnabled: true
  });
} catch (_) {
  // Already initialised (duplicate import) or the reCAPTCHA script is blocked —
  // never let this take the page down.
}

export const db = getFirestore(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

/** Escape a value for interpolation into HTML text or a double-quoted attribute. */
export function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
