import { collection, addDoc, updateDoc, deleteDoc, doc, serverTimestamp } from 'firebase/firestore'
import { db, isFirebaseConfigured } from '../firebase'

const COLLECTION = 'products'

export async function createProduct(data) {
  if (!isFirebaseConfigured) throw new Error('Firebase no está configurado todavía.')
  await addDoc(collection(db, COLLECTION), { ...data, createdAt: serverTimestamp() })
}

export async function updateProduct(id, data) {
  if (!isFirebaseConfigured) throw new Error('Firebase no está configurado todavía.')
  await updateDoc(doc(db, COLLECTION, id), data)
}

export async function deleteProduct(id) {
  if (!isFirebaseConfigured) throw new Error('Firebase no está configurado todavía.')
  await deleteDoc(doc(db, COLLECTION, id))
}
