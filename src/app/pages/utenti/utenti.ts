import { UtentiService } from '../../services/utenti.service';
import { Component } from '@angular/core';
import { Utente } from '../../models/utente.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-utenti',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './utenti.html',
  styleUrl: './utenti.css',
})
export class Utenti {

  utenti: Utente[] = [];
  utenteSelezionato?: Utente;

  constructor(private utentiService: UtentiService) {}

  caricaUtenteSingolo(id: number) {
    this.utentiService.getUtenteById(id).subscribe(data => {
      this.utenteSelezionato = data;
    });
  }
}