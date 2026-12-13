import { Injectable } from '@angular/core';
import { initializeApp } from 'firebase/app';
import { addDoc, collection, deleteDoc, doc, getFirestore, onSnapshot } from 'firebase/firestore';
import { Observable } from 'rxjs';

import { enviroment } from '../../enviroment/enviroment';

const app = initializeApp(enviroment.firebase);
const db = getFirestore(app);
const clientsRef = collection(db, 'clients');

@Injectable({ providedIn: 'root' })
export class Client {
  add(client: unknown) {
    return addDoc(clientsRef, client as object);
  }

  getAll(): Observable<any[]> {
    return new Observable((subscriber) =>
      onSnapshot(
        clientsRef,
        (snap) => subscriber.next(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
        (err) => subscriber.error(err),
      ),
    );
  }

  delete(id: string) {
    return deleteDoc(doc(db, 'clients', id));
  }
}