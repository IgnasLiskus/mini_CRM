import { Routes } from '@angular/router';
import { ClientNew } from './components/clients/client-new/client-new';
import { ClientList } from './components/clients/client-list/client-list';
import { Login } from './components/auth/login/login';
import { authGuard, guestGuard } from './services/auth_guard';

export const routes: Routes = [
  { path: 'login', component: Login, canActivate: [guestGuard] },
  { path: 'clients', component: ClientList, canActivate: [authGuard] },
  { path: 'clients/new', component: ClientNew, canActivate: [authGuard] },
  { path: '', redirectTo: 'clients', pathMatch: 'full' },
  { path: '**', redirectTo: 'clients' },
];