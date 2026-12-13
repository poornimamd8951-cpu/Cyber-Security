import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getAuth, GoogleAuthProvider, signInWithPopup,
  signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail,
  RecaptchaVerifier, signInWithPhoneNumber
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// Paste your own values from Firebase Console > Project settings > Your apps (Web).
// Do not commit real keys if the repo is public.
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const DASHBOARD = "/dashboard";

const $ = (id) => document.getElementById(id);
const status = $("status");
const say = (msg, type = "") => { status.textContent = msg; status.className = type; };
const goToDashboard = () => { say("Signed in. Opening your dashboard…", "ok"); window.location.href = DASHBOARD; };

const messages = {
  "auth/invalid-email": "Enter a valid email address.",
  "auth/missing-password": "Enter your password.",
  "auth/weak-password": "Use a password with at least 6 characters.",
  "auth/email-already-in-use": "This email already has an account. Sign in instead.",
  "auth/invalid-credential": "Email or password is incorrect.",
  "auth/user-not-found": "No account found for this email.",
  "auth/wrong-password": "Email or password is incorrect.",
  "auth/invalid-phone-number": "Enter a valid 10-digit mobile number.",
  "auth/invalid-verification-code": "That code is not correct. Check it and try again.",
  "auth/code-expired": "That code has expired. Request a new one.",
  "auth/too-many-requests": "Too many attempts. Wait a few minutes and try again.",
  "auth/popup-closed-by-user": "Google sign-in was closed. Try again when you are ready.",
  "auth/network-request-failed": "No internet connection. Check your network and try again."
};
const fail = (e) => say(messages[e.code] || "Something went wrong. Please try again.", "error");

/* ---------- Step 1: email or phone ---------- */
const forms = { id: $("idForm"), pw: $("pwForm"), otp: $("otpForm") };
function show(step) { for (const [k, f] of Object.entries(forms)) f.hidden = k !== step; say(""); }
let creating = false, phoneNumber = "";

$("idForm").onsubmit = (e) => {
  e.preventDefault();
  const v = $("identifier").value.trim();
  if (v.includes("@")) {
    $("idShown").textContent = v; show("pw"); $("password").focus();
  } else {
    let d = v.replace(/\D/g, "");
    if (d.length === 12 && d.startsWith("91")) d = d.slice(2);
    if (d.length !== 10) return say("Enter a valid email or 10-digit mobile number.", "error");
    phoneNumber = d; sendCode();
  }
};
$("changeId").onclick = () => show("id");
$("changeNum").onclick = () => { $("otp").value = ""; show("id"); };

/* ---------- Google ---------- */
$("googleBtn").onclick = async () => {
  try { await signInWithPopup(auth, new GoogleAuthProvider()); goToDashboard(); }
  catch (e) { fail(e); }
};

/* ---------- Email + password ---------- */
$("togglePw").onclick = () => {
  const pw = $("password"); const hide = pw.type === "text";
  pw.type = hide ? "password" : "text";
  $("togglePw").textContent = hide ? "Show" : "Hide";
  $("togglePw").setAttribute("aria-label", hide ? "Show password" : "Hide password");
};
$("modeBtn").onclick = () => {
  creating = !creating;
  $("emailSubmit").textContent = creating ? "Create account" : "Sign in";
  $("modeBtn").textContent = creating ? "I already have an account" : "Create an account";
  $("password").autocomplete = creating ? "new-password" : "current-password";
  say("");
};
$("pwForm").onsubmit = async (e) => {
  e.preventDefault();
  const email = $("identifier").value.trim(), pw = $("password").value;
  $("emailSubmit").disabled = true;
  try {
    creating ? await createUserWithEmailAndPassword(auth, email, pw)
             : await signInWithEmailAndPassword(auth, email, pw);
    goToDashboard();
  } catch (err) { fail(err); }
  $("emailSubmit").disabled = false;
};
$("forgotBtn").onclick = async () => {
  try { await sendPasswordResetEmail(auth, $("identifier").value.trim()); say("Reset link sent. Check your inbox.", "ok"); }
  catch (err) { fail(err); }
};

/* ---------- Phone + OTP ---------- */
let confirmation = null, timer = null, verifier = null;
function getVerifier() {
  if (!verifier) verifier = new RecaptchaVerifier(auth, "recaptcha", { size: "invisible" });
  return verifier;
}
function startCountdown(sec = 30) {
  const btn = $("resend"); btn.disabled = true;
  clearInterval(timer);
  timer = setInterval(() => {
    btn.textContent = sec > 0 ? `Resend code in ${sec--}s` : "Resend code";
    if (sec < 0) { clearInterval(timer); btn.disabled = false; }
  }, 1000);
}
async function sendCode() {
  $("idSubmit").disabled = true; say("Sending code…");
  try {
    confirmation = await signInWithPhoneNumber(auth, "+91" + phoneNumber, getVerifier());
    $("sentTo").textContent = "+91 " + phoneNumber;
    show("otp"); $("otp").focus(); startCountdown(); say("Code sent by SMS.", "ok");
  } catch (e) { fail(e); verifier?.clear(); verifier = null; }
  $("idSubmit").disabled = false;
}
$("resend").onclick = sendCode;
$("otpForm").onsubmit = async (e) => {
  e.preventDefault();
  const code = $("otp").value.trim();
  if (code.length !== 6) return say("Enter the 6-digit code.", "error");
  try { await confirmation.confirm(code); goToDashboard(); }
  catch (err) { fail(err); }
};