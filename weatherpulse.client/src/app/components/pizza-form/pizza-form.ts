import { Component, EventEmitter, Output } from '@angular/core';
import { Pizza } from '../../models/pizza.model';

@Component({
  selector: 'app-pizza-form',
  standalone: false,
  templateUrl: './pizza-form.html',
  styleUrl: './pizza-form.css',
})
export class PizzaForm {
  @Output() addPizza = new EventEmitter<Omit<Pizza, 'id'>>();

  name = '';
  isGlutenFree = false;

  onSubmit(): void {
    const trimmed = this.name.trim();
    if (trimmed.length < 2) {
      return;
    }

    this.addPizza.emit({
      name: trimmed,
      isGlutenFree: this.isGlutenFree,
    });

    this.name = '';
    this.isGlutenFree = false;
  }
}
