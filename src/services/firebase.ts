// Firebase Integration Adapter (Auth & Firestore)
import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, Auth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { getFirestore, Firestore, doc, setDoc, getDoc, collection, onSnapshot } from 'firebase/firestore';

class FirebaseService {
  private app: FirebaseApp | null = null;
  private auth: Auth | null = null;
  private db: Firestore | null = null;
  private isConfigured: boolean = false;

  public init(config?: any): boolean {
    try {
      if (!config || !config.apiKey || !config.projectId) {
        this.isConfigured = false;
        return false;
      }

      if (!getApps().length) {
        this.app = initializeApp(config);
      } else {
        this.app = getApp();
      }

      this.auth = getAuth(this.app);
      this.db = getFirestore(this.app);
      this.isConfigured = true;
      return true;
    } catch (error) {
      console.error('Failed to initialize Firebase:', error);
      this.isConfigured = false;
      return false;
    }
  }

  public getStatus() {
    return {
      isConfigured: this.isConfigured,
      hasAuth: !!this.auth,
      hasDb: !!this.db,
    };
  }

  public async signInWithGoogle(): Promise<any> {
    if (!this.auth) throw new Error('Firebase Auth is not initialized. Please configure Firebase in Settings.');
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(this.auth, provider);
    return result.user;
  }

  public async logout(): Promise<void> {
    if (!this.auth) return;
    await signOut(this.auth);
  }

  public async saveUserData(userId: string, data: any): Promise<void> {
    if (!this.db) return;
    const userRef = doc(this.db, 'users', userId);
    await setDoc(userRef, data, { merge: true });
  }

  public async loadUserData(userId: string): Promise<any | null> {
    if (!this.db) return null;
    const userRef = doc(this.db, 'users', userId);
    const snap = await getDoc(userRef);
    if (snap.exists()) {
      return snap.data();
    }
    return null;
  }
}

export const firebaseService = new FirebaseService();
