import { Routes } from '@angular/router';
import { ClientNew } from './components/clients/client-new/client-new';
import { ClientList } from './components/clients/client-list/client-list';

export const routes: Routes = [
  { path: 'clients', component: ClientList },
  { path: 'clients/new', component: ClientNew },
  { path: '', redirectTo: 'clients/new', pathMatch: 'full' },
];