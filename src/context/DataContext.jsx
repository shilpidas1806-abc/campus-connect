import { createContext, useContext, useState, useEffect } from "react";
import { collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc } from "firebase/firestore";
import { db, isFirebaseConfigured } from "../config/firebase";
import {
  INITIAL_ATTENDANCE,
  INITIAL_ASSIGNMENTS,
  INITIAL_MATERIALS,
  INITIAL_TIMETABLE,
  INITIAL_EXAMS,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_MESSAGES,
  INITIAL_NOTIFICATIONS,
  INITIAL_LIBRARY_BOOKS,
  INITIAL_PLACEMENTS,
  INITIAL_FEES,
  INITIAL_GRIEVANCES,
  INITIAL_LOST_ITEMS,
  INITIAL_FOUND_ITEMS,
  INITIAL_CLAIMS,
} from "../data/demoData";

const DataContext = createContext(null);

function usePersistedState(key, initialValue) {
  const [state, setState] = useState(() => {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : initialValue;
  });
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state));
  }, [key, state]);
  return [state, setState];
}

export function DataProvider({ children }) {
  const [attendance, setAttendance] = usePersistedState("cc_attendance", INITIAL_ATTENDANCE);
  const [assignments, setAssignments] = usePersistedState("cc_assignments", INITIAL_ASSIGNMENTS);
  const [materials, setMaterials] = usePersistedState("cc_materials", INITIAL_MATERIALS);
  const [timetable, setTimetable] = usePersistedState("cc_timetable", INITIAL_TIMETABLE);
  const [exams] = usePersistedState("cc_exams", INITIAL_EXAMS);
  const [announcements, setAnnouncements] = usePersistedState("cc_announcements", INITIAL_ANNOUNCEMENTS);
  const [messages, setMessages] = usePersistedState("cc_messages", INITIAL_MESSAGES);
  const [notifications, setNotifications] = usePersistedState("cc_notifications", INITIAL_NOTIFICATIONS);
  const [books, setBooks] = usePersistedState("cc_books", INITIAL_LIBRARY_BOOKS);
  const [placements, setPlacements] = usePersistedState("cc_placements", INITIAL_PLACEMENTS);
  const [fees, setFees] = usePersistedState("cc_fees", INITIAL_FEES);
  const [grievances, setGrievances] = usePersistedState("cc_grievances", INITIAL_GRIEVANCES);
  const [lostItems, setLostItems] = usePersistedState("cc_lost", INITIAL_LOST_ITEMS);
  const [foundItems, setFoundItems] = usePersistedState("cc_found", INITIAL_FOUND_ITEMS);
  const [claims, setClaims] = usePersistedState("cc_claims", INITIAL_CLAIMS);
  const [darkMode, setDarkMode] = usePersistedState("cc_darkmode", true);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    if (!isFirebaseConfigured || !db) return;
    const unsubs = [
      onSnapshot(collection(db, "attendance"), (s) => {
        if (!s.empty) setAttendance(s.docs.map((d) => ({ id: d.id, ...d.data() })));
      }),
      onSnapshot(collection(db, "assignments"), (s) => {
        if (!s.empty) setAssignments(s.docs.map((d) => ({ id: d.id, ...d.data() })));
      }),
      onSnapshot(collection(db, "materials"), (s) => {
        if (!s.empty) setMaterials(s.docs.map((d) => ({ id: d.id, ...d.data() })));
      }),
      onSnapshot(collection(db, "announcements"), (s) => {
        if (!s.empty) setAnnouncements(s.docs.map((d) => ({ id: d.id, ...d.data() })));
      }),
      onSnapshot(collection(db, "messages"), (s) => {
        if (!s.empty) setMessages(s.docs.map((d) => ({ id: d.id, ...d.data() })));
      }),
      onSnapshot(collection(db, "lostItems"), (s) => {
        if (!s.empty) setLostItems(s.docs.map((d) => ({ id: d.id, ...d.data() })));
      }),
      onSnapshot(collection(db, "foundItems"), (s) => {
        if (!s.empty) setFoundItems(s.docs.map((d) => ({ id: d.id, ...d.data() })));
      }),
      onSnapshot(collection(db, "claims"), (s) => {
        if (!s.empty) setClaims(s.docs.map((d) => ({ id: d.id, ...d.data() })));
      }),
    ];
    return () => unsubs.forEach((u) => u());
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const addToast = (message, type = "info") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const submitAssignment = async (id, submissionText) => {
    if (isFirebaseConfigured && db) {
      await updateDoc(doc(db, "assignments", id), { status: "Submitted", submissionText }).catch(() => {});
    }
    setAssignments((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: "Submitted", submissionText } : a))
    );
    addToast("Assignment submitted successfully!", "success");
  };

  const createAssignment = async (payload) => {
    const newAsg = {
      status: "Pending",
      submissionText: "",
      feedback: "",
      ...payload,
    };
    if (isFirebaseConfigured && db) {
      await addDoc(collection(db, "assignments"), newAsg).catch(() => {});
    } else {
      setAssignments((prev) => [{ id: `asg-${Date.now()}`, ...newAsg }, ...prev]);
    }
    addToast("New assignment published.", "success");
  };

  const updateAttendance = (id, deltaAttended, deltaTotal) => {
    setAttendance((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              attended: Math.max(0, item.attended + deltaAttended),
              total: Math.max(1, item.total + deltaTotal),
            }
          : item
      )
    );
    addToast("Attendance record updated.", "success");
  };

  const addMaterial = (payload) => {
    setMaterials((prev) => [
      { id: `mat-${Date.now()}`, date: new Date().toISOString().slice(0, 10), ...payload },
      ...prev,
    ]);
    addToast("Study material uploaded.", "success");
  };

  const addAnnouncement = (payload) => {
    setAnnouncements((prev) => [
      { id: `ann-${Date.now()}`, date: new Date().toISOString().slice(0, 10), ...payload },
      ...prev,
    ]);
    addToast("Announcement published.", "success");
  };

  const sendMessage = async (payload) => {
    const msg = {
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      read: true,
      ...payload,
    };
    if (isFirebaseConfigured && db) {
      await addDoc(collection(db, "messages"), msg).catch(() => {});
    } else {
      setMessages((prev) => [...prev, { id: `msg-${Date.now()}`, ...msg }]);
    }
  };

  const deleteMessage = async (id) => {
    if (isFirebaseConfigured && db) {
      await deleteDoc(doc(db, "messages", id)).catch(() => {});
    }
    setMessages((prev) => prev.filter((m) => m.id !== id));
    addToast("Message deleted.", "info");
  };

  const markNotificationRead = (id) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const toggleBookBorrow = (id) => {
    setBooks((prev) => prev.map((b) => (b.id === id ? { ...b, available: !b.available } : b)));
    addToast("Library book status updated.", "success");
  };

  const applyPlacement = (id) => {
    setPlacements((prev) => prev.map((p) => (p.id === id ? { ...p, status: "Applied" } : p)));
    addToast("Application submitted to Placement Cell!", "success");
  };

  const payFee = (id) => {
    setFees((prev) => prev.map((f) => (f.id === id ? { ...f, status: "Paid" } : f)));
    addToast("Fee payment recorded successfully!", "success");
  };

  const submitGrievance = (payload) => {
    setGrievances((prev) => [
      { id: `grv-${Date.now()}`, status: "Submitted", date: new Date().toISOString().slice(0, 10), ...payload },
      ...prev,
    ]);
    addToast("Grievance submitted to administration.", "success");
  };

  const reportLostItem = async (payload) => {
    const item = { status: "Open", ...payload };
    if (isFirebaseConfigured && db) {
      await addDoc(collection(db, "lostItems"), item).catch(() => {});
    } else {
      setLostItems((prev) => [{ id: `lost-${Date.now()}`, ...item }, ...prev]);
    }
    addToast("Lost item report published.", "success");
  };

  const reportFoundItem = async (payload) => {
    const item = { status: "Open", ...payload };
    if (isFirebaseConfigured && db) {
      await addDoc(collection(db, "foundItems"), item).catch(() => {});
    } else {
      setFoundItems((prev) => [{ id: `found-${Date.now()}`, ...item }, ...prev]);
    }
    addToast("Found item report published.", "success");
  };

  const submitClaim = (payload) => {
    setClaims((prev) => [
      { id: `clm-${Date.now()}`, status: "Pending Verification", date: new Date().toISOString().slice(0, 10), ...payload },
      ...prev,
    ]);
    addToast("Claim request submitted for staff verification.", "success");
  };

  const resolveClaim = (claimId, decision) => {
    const target = claims.find((c) => c.id === claimId);
    setClaims((prev) => prev.map((c) => (c.id === claimId ? { ...c, status: decision } : c)));
    if (decision === "Approved" && target) {
      setLostItems((prev) => prev.map((l) => (l.id === target.lostId ? { ...l, status: "Resolved" } : l)));
      setFoundItems((prev) => prev.map((f) => (f.id === target.foundId ? { ...f, status: "Resolved" } : f)));
    }
    addToast(`Claim ${decision.toLowerCase()}.`, decision === "Approved" ? "success" : "info");
  };

  return (
    <DataContext.Provider
      value={{
        attendance,
        assignments,
        materials,
        timetable,
        setTimetable,
        exams,
        announcements,
        messages,
        notifications,
        darkMode,
        setDarkMode,
        toasts,
        addToast,
        submitAssignment,
        createAssignment,
        updateAttendance,
        addMaterial,
        addAnnouncement,
        sendMessage,
        deleteMessage,
        markNotificationRead,
        books,
        toggleBookBorrow,
        placements,
        applyPlacement,
        fees,
        payFee,
        grievances,
        submitGrievance,
        lostItems,
        foundItems,
        claims,
        reportLostItem,
        reportFoundItem,
        submitClaim,
        resolveClaim,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
