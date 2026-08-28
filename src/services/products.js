import { collection, onSnapshot, orderBy, query } from 'firebase/firestore'
import { db, isFirebaseConfigured } from '../firebase'
import { products as seedProducts } from '../data'

const COLLECTION = 'products'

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

// Para el sitio público: si todavía no hay productos cargados, muestra los de ejemplo.
export function subscribeToProducts(onData) {
  return subscribeRaw((items) => onData(items.length ? items : seedProducts))
}

// Para el admin: solo productos reales de Firestore (nunca los de ejemplo, que no se pueden editar/borrar).
export function subscribeToProductsAdmin(onData) {
  return subscribeRaw(onData)
}
