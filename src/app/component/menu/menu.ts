import { Component } from '@angular/core';
import { Piatto } from '../../models/piatto';

@Component({
  selector: 'app-menu',
  imports: [],
  templateUrl: './menu.html',
  styleUrl: './menu.css',
})
export class Menu {
  
  piatti: Piatto[] = [
    { id: 1, nome: 'Pizza Margherita', prezzo: 8, quantita: 0 },
    { id: 2, nome: 'Carbonara', prezzo: 12, quantita: 0 },
    { id: 3, nome: 'Tiramisù', prezzo: 6, quantita: 0 }
  ];

  totale = 0;

  aggiornaOrdine(variazione: number, piatto: Piatto) {
    //Aggiorna la quantità del piatto specifico
    piatto.quantita += variazione;
    
    //Ricalcola il totale
    this.calcolaTotale();
  }

  private calcolaTotale() {

    this.totale = this.piatti.reduce((acc, p) => acc + (p.prezzo * p.quantita), 0);
  }

  resettaOrdine() {
    
    this.piatti.forEach(p => p.quantita = 0);
    this.totale = 0;
  }
}
