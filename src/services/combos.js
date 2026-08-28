import {
  collection,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  serverTimestamp,
  orderBy,
  query,
} from 'firebase/firestore'
import { db, isFirebaseConfigured } from '../firebase'
import { combos as seedCombos } from '../data'

const COLLECTION = 'combos'

function subscribeRaw(onData) {
  if (!isFirebaseConfigured) {
    onData([])
    return () => {}
  }
  const q = query(collection(db, COLLECTION), orderBy('createdAt', 'desc'))
  return onSnapshot(
    q,
    (snap) => onData(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
    () => onData([]),
  )
}

// Para el sitio público: si todavía no hay combos cargados, muestra los de ejemplo.
export function subscribeToCombos(onData) {
  return subscribeRaw((items) => onData(items.length ? items : seedCombos))
}

// Para el admin: solo combos reales de Firestore (nunca los de ejemplo, que no se pueden editar/borrar).
export function subscribeToCombosAdmin(onData) {
  return subscribeRaw(onData)
}

export async function createCombo(data) {
  if (!isFirebaseConfigured) throw new Error('Firebase no está configurado todavía.')
  await addDoc(collection(db, COLLECTION), { ...data, createdAt: serverTimestamp() })
}

export async function updateCombo(id, data) {
  if (!isFirebaseConfigured) throw new Error('Firebase no está configurado todavía.')
  await updateDoc(doc(db, COLLECTION, id), data)
}

export async function deleteCombo(id) {
  if (!isFirebaseConfigured) throw new Error('Firebase no está configurado todavía.')
  await deleteDoc(doc(db, COLLECTION, id))
}
