export const getAuth = () => ({ currentUser: null });
/* test helper: failAnon = n makes the next n sign-ins fail the way a dropped connection does */
const fake = { failAnon: 0 };
globalThis.__fakeAuth = fake;
export const signInAnonymously = async auth => {
  if (fake.failAnon > 0) { fake.failAnon--; throw { code: "auth/network-request-failed" }; }
  auth.currentUser = { uid: "anon1", isAnonymous: true }; return { user: auth.currentUser };
};
export const onAuthStateChanged = (auth, cb) => cb(null);
export const signInWithEmailAndPassword = async () => { throw { code: "auth/invalid-credential" }; };
export const createUserWithEmailAndPassword = async () => { throw { code: "auth/operation-not-allowed" }; };
export const signOut = async () => {};
