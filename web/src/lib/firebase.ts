// DEO ENTERPRISE - Firebase Client, Firestore Database & Storage Bridge
import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import {
  getFirestore,
  Firestore,
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  serverTimestamp,
  doc,
  updateDoc
} from "firebase/firestore";
import { getAuth, Auth } from "firebase/auth";
import { getStorage, FirebaseStorage } from "firebase/storage";
import { getAnalytics, isSupported, Analytics } from "firebase/analytics";

export interface EnquiryRecord {
  id?: string;
  name: string;
  phone: string;
  email?: string;
  city: string;
  businessType: string;
  interestedProduct: string;
  estimatedConsumption?: string;
  message: string;
  createdAt: string;
  status: 'new' | 'contacted' | 'quoted' | 'closed';
  source?: string;
}

export interface OrderRecord {
  id: string;
  customerName: string;
  customerPhone: string;
  city: string;
  orderType: 'Burner' | 'Pellet Fuel' | 'Event Booking';
  item: string;
  quantity: string;
  totalAmount: number;
  status: 'Pending' | 'Confirmed' | 'Processing' | 'Dispatched' | 'Delivered';
  createdAt: string;
}

// Firebase configuration from environment variables with provided defaults
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "AIzaSyDUDX69wEPK4b-S8k28xb5CQ4aEEUeEfwY",
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "deo-enterprises.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "deo-enterprises",
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "deo-enterprises.firebasestorage.app",
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "794981839907",
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "1:794981839907:web:dbf59ef825afce7733ad96",
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID || "G-GZ0WM6E6M9"
};

// Initialize Firebase App instance singleton
const app: FirebaseApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// Initialize Firebase Services
const db: Firestore = getFirestore(app);
const auth: Auth = getAuth(app);
const storage: FirebaseStorage = getStorage(app);

// Initialize Analytics conditionally (Client side only)
let analytics: Analytics | null = null;
if (typeof window !== "undefined") {
  isSupported().then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  }).catch((err) => {
    console.debug("Firebase Analytics not initialized:", err);
  });
}

export { app, db, auth, storage, analytics };

// Default local storage keys for offline caching / rapid local sync
const MOCK_STORAGE_KEY_ENQUIRIES = 'deo_enterprise_enquiries_v1';
const MOCK_STORAGE_KEY_ORDERS = 'deo_enterprise_orders_v1';

export const INITIAL_ORDERS: OrderRecord[] = [
  {
    id: "DEO-ORD-1001",
    customerName: "Radhe Shyam Namkeen Udyog",
    customerPhone: "+91 9839123456",
    city: "Gorakhpur",
    orderType: "Burner",
    item: "BRV50-1 Kcal Pellet Burner (30k-100k Kcal)",
    quantity: "1 Unit + 200 KG Pellets",
    totalAmount: 48500,
    status: "Processing",
    createdAt: "2026-11-25 10:30 AM"
  },
  {
    id: "DEO-ORD-1002",
    customerName: "Maa Durga Catering Services",
    customerPhone: "+91 9415678901",
    city: "Deoria",
    orderType: "Pellet Fuel",
    item: "50 KG Commercial Biomass Pellet Sacks",
    quantity: "10 Bags (500 KG)",
    totalAmount: 7000,
    status: "Dispatched",
    createdAt: "2026-11-25 02:15 PM"
  },
  {
    id: "DEO-ORD-1003",
    customerName: "Shree Krishna Sweets & Bakery",
    customerPhone: "+91 9120456789",
    city: "Basti",
    orderType: "Burner",
    item: "BRV30-1 Kcal Commercial Pellet Burner",
    quantity: "1 Unit",
    totalAmount: 38000,
    status: "Delivered",
    createdAt: "2026-11-24 11:00 AM"
  },
  {
    id: "DEO-ORD-1004",
    customerName: "Awadh Marriage Garden",
    customerPhone: "+91 9792345678",
    city: "Gorakhpur",
    orderType: "Event Booking",
    item: "BRV50-2 Burner Rental + 400 KG Event Fuel",
    quantity: "Event Package",
    totalAmount: 18500,
    status: "Confirmed",
    createdAt: "2026-11-26 09:15 AM"
  }
];

export const INITIAL_ENQUIRIES: EnquiryRecord[] = [
  {
    id: "ENQ-101",
    name: "Rameshwar Maurya",
    phone: "+91 9838012345",
    email: "mauryafoods@gmail.com",
    city: "Gorakhpur (Sahjanwa)",
    businessType: "Namkeen Manufacturing",
    interestedProduct: "BRV50-1 Burner & 1 Ton Monthly Fuel",
    estimatedConsumption: "50 kg/day",
    message: "Humari 2 bhatti hain namkeen ki. Abhi coal use krte hain. Cost calculation aur demo chahiye.",
    createdAt: "2026-11-26 09:40 AM",
    status: "new",
    source: "Website Direct"
  },
  {
    id: "ENQ-102",
    name: "Ajay Singh",
    phone: "+91 9450891234",
    email: "ajay.caterers@gmail.com",
    city: "Maharajganj",
    businessType: "Wedding Caterer",
    interestedProduct: "BRV30-1 Portable Burner",
    estimatedConsumption: "Per function basis",
    message: "Wedding season ke liye 2 burners chahiye jo easily portable ho bhatti par lag sake.",
    createdAt: "2026-11-25 04:20 PM",
    status: "contacted",
    source: "Website Direct"
  },
  {
    id: "ENQ-103",
    name: "Vikramaditya Tiwari",
    phone: "+91 9161234567",
    city: "Kushinagar",
    businessType: "Dealership / Showroom",
    interestedProduct: "Authorized City Dealership",
    message: "Kushinagar district me dealer banna chahte hain. Stove aur fuel distribution terms batayein.",
    createdAt: "2026-11-24 01:10 PM",
    status: "quoted",
    source: "Website Direct"
  }
];

// Helper to submit new enquiry to Firebase Cloud Firestore and Local Cache
export async function submitEnquiry(
  enquiry: Omit<EnquiryRecord, 'id' | 'createdAt' | 'status'>
): Promise<{ success: boolean; id: string; firestoreSaved: boolean }> {
  const localId = `ENQ-${Date.now().toString().slice(-4)}`;
  const dateStr = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

  let firestoreSaved = false;
  let finalId = localId;

  // 1. Attempt writing to Cloud Firestore collection "enquiries"
  try {
    const docRef = await addDoc(collection(db, "enquiries"), {
      ...enquiry,
      status: "new",
      createdAtFormatted: dateStr,
      timestamp: serverTimestamp(),
      source: "DEO Enterprise Website"
    });
    if (docRef?.id) {
      finalId = docRef.id;
      firestoreSaved = true;
      console.log("Successfully saved enquiry to Cloud Firestore with ID:", docRef.id);
    }
  } catch (firestoreError) {
    console.warn("Firestore write skipped/offline (fallback to local cache):", firestoreError);
  }

  // 2. Cache locally so Admin UI can see it immediately
  const newRecord: EnquiryRecord = {
    ...enquiry,
    id: finalId,
    createdAt: dateStr,
    status: 'new',
    source: firestoreSaved ? "Cloud Firestore" : "Local Sync"
  };

  try {
    if (typeof window !== 'undefined') {
      const existingStr = localStorage.getItem(MOCK_STORAGE_KEY_ENQUIRIES);
      const list: EnquiryRecord[] = existingStr ? JSON.parse(existingStr) : INITIAL_ENQUIRIES;
      // Prepend to top
      const updatedList = [newRecord, ...list.filter(item => item.id !== finalId)];
      localStorage.setItem(MOCK_STORAGE_KEY_ENQUIRIES, JSON.stringify(updatedList));
    }
  } catch (storageError) {
    console.error("Local storage error:", storageError);
  }

  return { success: true, id: finalId, firestoreSaved };
}

// Fetch live enquiries from Cloud Firestore with fallback to cached storage
export async function fetchFirestoreEnquiries(): Promise<EnquiryRecord[]> {
  try {
    const q = query(collection(db, "enquiries"), orderBy("timestamp", "desc"));
    const snapshot = await getDocs(q);

    if (!snapshot.empty) {
      const remoteList: EnquiryRecord[] = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          name: data.name || "Customer",
          phone: data.phone || "",
          email: data.email || "",
          city: data.city || "",
          businessType: data.businessType || "General",
          interestedProduct: data.interestedProduct || "Biomass Burner",
          estimatedConsumption: data.estimatedConsumption || "",
          message: data.message || "",
          createdAt: data.createdAtFormatted || new Date().toLocaleDateString('en-IN'),
          status: data.status || "new",
          source: "Cloud Firestore"
        };
      });

      // Merge with initial/local enquiries
      const localCached = getStoredEnquiries();
      const combined = [...remoteList];
      for (const loc of localCached) {
        if (!combined.some(r => r.id === loc.id || (r.phone === loc.phone && r.name === loc.name))) {
          combined.push(loc);
        }
      }

      if (typeof window !== 'undefined') {
        localStorage.setItem(MOCK_STORAGE_KEY_ENQUIRIES, JSON.stringify(combined));
      }
      return combined;
    }
  } catch (err) {
    console.warn("Firestore query error (using local cache):", err);
  }

  return getStoredEnquiries();
}

// Helper to get enquiries synchronously for instant render
export function getStoredEnquiries(): EnquiryRecord[] {
  if (typeof window === 'undefined') return INITIAL_ENQUIRIES;
  try {
    const raw = localStorage.getItem(MOCK_STORAGE_KEY_ENQUIRIES);
    if (!raw) {
      localStorage.setItem(MOCK_STORAGE_KEY_ENQUIRIES, JSON.stringify(INITIAL_ENQUIRIES));
      return INITIAL_ENQUIRIES;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_ENQUIRIES;
  }
}

// Helper to update enquiry status in Firestore and Local Cache
export async function updateEnquiryStatus(id: string, newStatus: EnquiryRecord["status"]) {
  try {
    // Attempt Firestore update
    const docRef = doc(db, "enquiries", id);
    await updateDoc(docRef, { status: newStatus });
  } catch (e) {
    console.debug("Firestore status update skipped/offline:", e);
  }

  if (typeof window !== 'undefined') {
    const list = getStoredEnquiries();
    const updated = list.map(item => item.id === id ? { ...item, status: newStatus } : item);
    localStorage.setItem(MOCK_STORAGE_KEY_ENQUIRIES, JSON.stringify(updated));
  }
}

// Helper to get orders for admin panel
export function getStoredOrders(): OrderRecord[] {
  if (typeof window === 'undefined') return INITIAL_ORDERS;
  try {
    const raw = localStorage.getItem(MOCK_STORAGE_KEY_ORDERS);
    if (!raw) {
      localStorage.setItem(MOCK_STORAGE_KEY_ORDERS, JSON.stringify(INITIAL_ORDERS));
      return INITIAL_ORDERS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_ORDERS;
  }
}
