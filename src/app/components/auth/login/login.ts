import { Component, inject, signal } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { Auth } from '../../../services/auth';

const MESSAGES: Record<string, string> = {
  'auth/invalid-credential': 'Neteisingas el. paštas arba slaptažodis.',
  'auth/user-not-found': 'Vartotojas su tokiu el. paštu nerastas.',
  'auth/wrong-password': 'Neteisingas slaptažodis.',
  'auth/email-already-in-use': 'Vartotojas su tokiu el. paštu jau egzistuoja.',
  'auth/weak-password': 'Slaptažodis per silpnas (mažiausiai 6 simboliai).',
  'auth/invalid-email': 'Neteisingas el. pašto formatas.',
  'auth/too-many-requests': 'Per daug bandymų. Pabandykite vėliau.',
  'auth/network-request-failed': 'Nėra ryšio su serveriu. Patikrinkite internetą.',
  'auth/operation-not-allowed': 'El. pašto prisijungimas neįjungtas Firebase nustatymuose.',
};

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private fb = inject(FormBuilder);
  private auth = inject(Auth);
  private router = inject(Router);

  mode = signal<'login' | 'register'>('login');
  error = signal('');
  loading = signal(false);

  form = this.fb.nonNullable.group(
    {
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirm: [''],
    },
    { validators: (g: AbstractControl): ValidationErrors | null =>
        this.mode() === 'register' && g.get('password')?.value !== g.get('confirm')?.value
          ? { mismatch: true }
          : null },
  );

  invalid(name: string): boolean {
    const c = this.form.get(name);
    return !!c && c.invalid && (c.touched || c.dirty);
  }

  setMode(mode: 'login' | 'register'): void {
    this.mode.set(mode);
    this.error.set('');
    this.form.reset();
  }

  async submit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading.set(true);
    this.error.set('');
    const { email, password } = this.form.getRawValue();
    try {
      if (this.mode() === 'register') {
        await this.auth.register(email, password);
      } else {
        await this.auth.login(email, password);
      }
      await this.router.navigate(['/clients']);
    } catch (e) {
      const code = (e as { code?: string }).code ?? '';
      this.error.set(MESSAGES[code] ?? 'Įvyko klaida. Bandykite dar kartą.');
    } finally {
      this.loading.set(false);
    }
  }
}