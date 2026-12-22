import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Pizza } from '../../models/pizza.model';

@Component({
  selector: 'app-pizza-list',
  standalone: false,
  templateUrl: './pizza-list.html',
  styleUrl: './pizza-list.css',
})
export class PizzaList {
  @Input() pizzas: Pizza[] | null = null;
  @Input() errorMessage: string | null = null;
  @Output() toggleGlutenFree = new EventEmitter<Pizza>();
  @Output() deletePizza = new EventEmitter<number>();

  onToggle(pizza: Pizza): void {
    this.toggleGlutenFree.emit({
      ...pizza,
      isGlutenFree: !pizza.isGlutenFree,
    });
  }

  onDelete(id: number): void {
    this.deletePizza.emit(id);
  }
}
