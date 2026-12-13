import { Injectable, inject } from '@angular/core';
import { Firestore, addDoc, collection, collectionData, deleteDoc, doc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ClientService {
  private firestore = inject(Firestore);
  private clientsRef = collection(this.firestore, 'clients');

  add(client: unknown) {
    return addDoc(this.clientsRef, client as object);
  }

  getAll(): Observable<any[]> {
    return collectionData(this.clientsRef, { idField: 'id' });
  }

  delete(id: string) {
    return deleteDoc(doc(this.firestore, 'clients', id));
  }
}