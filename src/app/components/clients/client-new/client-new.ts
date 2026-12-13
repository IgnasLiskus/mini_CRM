import { Component, inject } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Client } from '../../../services/client';

const PHONE_PATTERN = /^\+\d+$/;      // +37065312345
const VAT_PATTERN = /^(LT)?\d+$/;     // skaičiai arba LT + skaičiai
const CODE_PATTERN = /^\d+$/;         // tik skaičiai

@Component({
  selector: 'app-client-new',
  imports: [ReactiveFormsModule],
  templateUrl: './client-new.html',
  styleUrl: './client-new.css',
})
export class ClientNew {
  private fb = inject(FormBuilder);

  form: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(30)]],
    companyCode: ['', [Validators.pattern(CODE_PATTERN)]],
    vatCode: ['', [Validators.pattern(VAT_PATTERN)]],
    address: [''],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', [Validators.minLength(10), Validators.maxLength(12), Validators.pattern(PHONE_PATTERN)]],
    contacts: this.fb.array([this.createContact()], Validators.minLength(1)),
  });

  get contacts(): FormArray {
    return this.form.get('contacts') as FormArray;
  }

  createContact(): FormGroup {
    return this.fb.group({
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      position: [''],
      phone: ['', [Validators.minLength(10), Validators.maxLength(12), Validators.pattern(PHONE_PATTERN)]],
    });
  }

  addContact(): void { this.contacts.push(this.createContact()); }
  removeContact(i: number): void { this.contacts.removeAt(i); }

  invalid(control: AbstractControl | null): boolean {
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  private clientService = inject(Client);

  async register(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    console.log('Registruojama įmonė:', this.form.value);

    try {
      await this.clientService.add(this.form.value);
      console.log('Įrašyta į Firebase');
      this.form.reset();
      this.contacts.clear();
      this.contacts.push(this.createContact());
    } catch (err) {
      console.error('Klaida įrašant į Firebase:', err);
    }
  }
}