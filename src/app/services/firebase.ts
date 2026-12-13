import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

import { enviroment } from '../../enviroment/enviroment';

export const app = getApps().length ? getApp() : initializeApp(enviroment.firebase);
export const auth = getAuth(app);
export const db = getFirestore(app);