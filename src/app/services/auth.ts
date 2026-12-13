import { Injectable, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import {
  User,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';

import { auth } from './firebase';

@Injectable({ providedIn: 'root' })
export class Auth {
  private router = inject(Router);

  /** Dabartinis vartotojas (null, jei neprisijungęs) */
  readonly user = signal<User | null>(null);

  /** Išsipildo, kai Firebase nustato pradinę būseną (svarbu po puslapio perkrovimo) */
  readonly ready: Promise<void>;

  constructor() {
    this.ready = new Promise((resolve) => {
      onAuthStateChanged(auth, (u) => {
        this.user.set(u);
        resolve();
      });
    });
  }

  register(email: string, password: string) {
    return createUserWithEmailAndPassword(auth, email, password);
  }

  login(email: string, password: string) {
    return signInWithEmailAndPassword(auth, email, password);
  }

  async logout() {
    await signOut(auth);
    await this.router.navigate(['/login']);
  }
}