import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Piatto } from '../../models/piatto';

@Component({
  selector: 'app-dish-item',
  imports: [],
  templateUrl: './dish-item.html',
  styleUrl: './dish-item.css',
})
export class DishItem {

  @Input() piatto!: Piatto; 
  @Output() cambioQuantita = new EventEmitter<number>();

  modifica(valore: number) {
    
    this.cambioQuantita.emit(valore);
  }
}