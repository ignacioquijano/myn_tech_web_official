import {
  collection,
  addDoc,
  onSnapshot,
  doc,
  updateDoc,
  serverTimestamp,
  orderBy,
  query,
} from 'firebase/firestore'
import { db, isFirebaseConfigured } from '../firebase'

const COLLECTION = 'orders'

export async function recordOrder(order) {
  if (!isFirebaseConfigured) return
  try {
    await addDoc(collection(db, COLLECTION), { ...order, status: 'nuevo', createdAt: serverTimestamp() })
  } catch (err) {
    console.warn('No se pudo guardar el pedido en Firebase:', err)
  }
}

export function subscribeToOrders(onData) {
  if (!isFirebaseConfigured) {
    onData([])
    return () => {}
  }
  const q = query(collection(db, COLLECTION), orderBy('createdAt', 'desc'))
  return onSnapshot(q, (snap) => onData(snap.docs.map((d) => ({ id: d.id, ...d.data() }))))
}

export async function setOrderStatus(id, status) {
  if (!isFirebaseConfigured) return
  await updateDoc(doc(db, COLLECTION, id), { status })
}
