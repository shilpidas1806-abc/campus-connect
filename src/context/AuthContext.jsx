import { createContext, useContext, useState, useEffect } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { doc, getDoc, setDoc, updateDoc, collection, getDocs } from "firebase/firestore";
import { DEMO_USERS } from "../data/demoData";
import { auth, db, isFirebaseConfigured } from "../config/firebase";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    if (isFirebaseConfigured) return null;
    const saved = localStorage.getItem("cc_user");
    return saved ? JSON.parse(saved) : null;
  });
  const [authLoading, setAuthLoading] = useState(isFirebaseConfigured);

  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem("cc_users");
    return saved ? JSON.parse(saved) : DEMO_USERS;
  });

  useEffect(() => {
    if (!isFirebaseConfigured) {
      localStorage.setItem("cc_users", JSON.stringify(users));
    }
  }, [users]);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth || !db) {
      setAuthLoading(false);
      return;
    }

    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        try {
          const snap = await getDoc(doc(db, "users", fbUser.uid));
          if (snap.exists()) {
            setUser({ id: fbUser.uid, ...snap.data() });
          } else {
            const fallbackProfile = {
              id: fbUser.uid,
              name: fbUser.displayName || "Asmita Lal",
              initials: "AL",
              email: fbUser.email,
              role: "student",
              college: "Techno International New Town",
              university: "MAKAUT",
              department: "Information Technology",
              course: "B.Tech",
              year: "2nd Year",
              semester: "3rd Semester",
              location: "West Bengal, India",
            };
            await setDoc(doc(db, "users", fbUser.uid), fallbackProfile);
            setUser(fallbackProfile);
          }

          const allUsersSnap = await getDocs(collection(db, "users"));
          setUsers(allUsersSnap.docs.map((d) => ({ id: d.id, ...d.data() })));
        } catch (err) {
          console.error("Failed to load user profile:", err);
        }
      } else {
        setUser(null);
      }
      setAuthLoading(false);
    });

    return () => unsub();
  }, []);

  const formatAuthError = (err) => {
    const code = err?.code || "";
    if (code === "auth/configuration-not-found") {
      return "Email/Password sign-in is not enabled in Firebase Console (Authentication → Sign-in method → Email/Password).";
    }
    if (code === "auth/email-already-in-use") {
      return "An account with this email already exists.";
    }
    if (code === "auth/invalid-credential" || code === "auth/wrong-password" || code === "auth/user-not-found") {
      return "Invalid email or password.";
    }
    if (code === "auth/weak-password") {
      return "Password must be at least 6 characters.";
    }
    return err?.message || "Authentication failed.";
  };

  const login = async (email, password) => {
    if (isFirebaseConfigured && auth) {
      try {
        const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
        const snap = await getDoc(doc(db, "users", cred.user.uid));
        const profile = snap.exists() ? { id: cred.user.uid, ...snap.data() } : { id: cred.user.uid, email };
        setUser(profile);
        return profile;
      } catch (err) {
        throw new Error(formatAuthError(err));
      }
    }

    const found = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );
    if (!found) {
      throw new Error("Invalid email or password.");
    }
    setUser(found);
    localStorage.setItem("cc_user", JSON.stringify(found));
    return found;
  };

  const quickDemoLogin = (role) => {
    const found = users.find((u) => u.role === role) || DEMO_USERS.find((u) => u.role === role);
    if (found) {
      setUser(found);
      localStorage.setItem("cc_user", JSON.stringify(found));
    }
    return found;
  };

  const register = async ({ name, email, password, role, department }) => {
    const initials = name
      .trim()
      .split(/\s+/)
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

    if (isFirebaseConfigured && auth && db) {
      try {
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        const newProfile = {
          name: name.trim(),
          initials: initials || "AL",
          email: email.trim().toLowerCase(),
          role,
          college: "Techno International New Town",
          university: "MAKAUT",
          department: department || "Information Technology",
          course: "B.Tech",
          year: role === "student" ? "2nd Year" : undefined,
          semester: role === "student" ? "3rd Semester" : undefined,
          location: "West Bengal, India",
        };
        await setDoc(doc(db, "users", cred.user.uid), newProfile);
        const fullUser = { id: cred.user.uid, ...newProfile };
        setUser(fullUser);
        return fullUser;
      } catch (err) {
        throw new Error(formatAuthError(err));
      }
    }

    if (users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) {
      throw new Error("An account with this email already exists.");
    }
    const newUser = {
      id: `${role.slice(0, 3)}-${Date.now()}`,
      name: name.trim(),
      initials: initials || "SD",
      email: email.trim().toLowerCase(),
      password,
      role,
      department: department || "Information Technology",
      semester: role === "student" ? "3rd Semester" : undefined,
      cgpa: role === "student" ? 8.9 : undefined,
    };
    setUsers((prev) => [...prev, newUser]);
    setUser(newUser);
    localStorage.setItem("cc_user", JSON.stringify(newUser));
    return newUser;
  };

  const logout = async () => {
    if (isFirebaseConfigured && auth) {
      await signOut(auth);
    }
    setUser(null);
    localStorage.removeItem("cc_user");
  };

  const updateProfile = async (updates) => {
    if (!user) throw new Error("No authenticated user found.");
    const nextName = (updates.name ?? user.name ?? "").trim();
    const nextInitials = nextName
      ? nextName
          .split(/\s+/)
          .filter(Boolean)
          .map((n) => n[0])
          .join("")
          .slice(0, 2)
          .toUpperCase()
      : user.initials || "ST";

    const updated = {
      ...user,
      ...updates,
      name: nextName,
      initials: nextInitials,
    };

    if (isFirebaseConfigured && db && user.id) {
      await setDoc(doc(db, "users", user.id), updated, { merge: true });
    } else {
      setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
      localStorage.setItem("cc_user", JSON.stringify(updated));
    }
    setUser(updated);
    return updated;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        users,
        authLoading,
        isDemoMode: !isFirebaseConfigured,
        login,
        quickDemoLogin,
        register,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
