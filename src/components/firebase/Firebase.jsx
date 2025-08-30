import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { collection, getDocs, getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDkU7-x2vlPozQ_9F_mJDtcmJMXVSm0cBE",
  authDomain: "olx-clone-45643.firebaseapp.com",
  projectId: "olx-clone-45643",
  storageBucket: "olx-clone-45643.firebasestorage.app",
  messagingSenderId: "1016210722022",
  appId: "1:1016210722022:web:40c867a9bcae8010f1bf27"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const storage = getStorage(app);
const fireStore = getFirestore(app);

const fetchFromFireStore = async () => {
  try {
    const productsCollection = collection(fireStore, 'products');
    const productSnapshot = await getDocs(productsCollection);
    const productList = productSnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    return productList;
  } catch (error) {
    console.error('Error fetching products from Firestore:', error);
    return [];
  }
};

export { auth, provider, storage, fireStore, fetchFromFireStore };