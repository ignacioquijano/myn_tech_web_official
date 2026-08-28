import { getAuth } from 'firebase/auth'
import { app, isFirebaseConfigured } from './firebase'

export const auth = isFirebaseConfigured ? getAuth(app) : null
