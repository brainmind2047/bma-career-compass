// Login settings for Brain & Mind Academy (Firebase project "bma-life").
// These values are public by design: they identify the project; access is controlled by Firebase's authorised domains.
window.BMA_FIREBASE = {
  apiKey: "AIzaSyBbQbBxyr1Ij2h32Y2Ie5Ymm0njvrr6VZQ",
  authDomain: "bma-life.firebaseapp.com",
  projectId: "bma-life",
  storageBucket: "bma-life.firebasestorage.app",
  messagingSenderId: "913403802378",
  appId: "1:913403802378:web:eb50e4f382bf564db980f3"
};
// Mobile login is switched OFF until the pilot (SMS needs the paid Blaze plan). Login = Google or guest.
// To bring it back: set BMA_PHONE_LOGIN to true (and BMA_PHONE_OTP to true once Blaze billing is on).
if (window.BMA_PHONE_LOGIN === undefined) window.BMA_PHONE_LOGIN = false;
if (window.BMA_PHONE_OTP === undefined) window.BMA_PHONE_OTP = false;
