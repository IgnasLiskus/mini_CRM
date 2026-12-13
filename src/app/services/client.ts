import { Injectable } from '@angular/core';
import { addDoc, collection, deleteDoc, doc, onSnapshot } from 'firebase/firestore';
import { Observable } from 'rxjs';

import { db } from './firebase';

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