import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Client } from '../../../services/client';

@Component({
  selector: 'app-client-list',
  imports: [AsyncPipe],
  templateUrl: './client-list.html',
  styleUrl: './client-list.css',
})
export class ClientList {
  private clientService = inject(Client);
  clients$ = this.clientService.getAll();

  remove(id: string) {
    this.clientService.delete(id);
  }
}