import { getAuth, GoogleAuthProvider } from 'https://www.gstatic.com/firebasejs/11.7.1/firebase-auth.js';
import { app } from '/firebase-config.js';

// Imported by the admin panel only. The Auth SDK opens a sign-in iframe on the
// project's authDomain, which public pages neither need nor are allowed to frame.
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
