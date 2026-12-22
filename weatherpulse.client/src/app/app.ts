import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Pizza } from './models/pizza.model';
import { WeatherForecast } from './models/weather-forecast.model';
import { PizzaService } from './services/pizza.service';
import { WeatherService } from './services/weather.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css',
})
export class App implements OnInit {
  public forecasts: WeatherForecast[] | null = null;
  public weatherError: string | null = null;

  public pizzas: Pizza[] | null = null;
  public pizzaError: string | null = null;

  constructor(
    private readonly weatherService: WeatherService,
    private readonly pizzaService: PizzaService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  get glutenFreeCount(): number {
    return this.pizzas?.filter((p) => p.isGlutenFree).length ?? 0;
  }

  ngOnInit(): void {
    this.loadForecasts();
    this.loadPizzas();
  }

  loadForecasts(): void {
    this.weatherError = null;
    this.weatherService.getForecasts(7).subscribe({
      next: (result) => {
        this.forecasts = result;
        this.cdr.markForCheck();
      },
      error: (error: unknown) => {
        console.error('Unable to load weather forecasts.', error);
        this.weatherError = 'Unable to load weather forecasts. Please try again later.';
        this.cdr.markForCheck();
      },
    });
  }

  refreshForecasts(): void {
    this.forecasts = null;
    this.loadForecasts();
  }

  loadPizzas(): void {
    this.pizzaError = null;
    this.pizzaService.getAll().subscribe({
      next: (result) => {
        this.pizzas = result;
        this.cdr.markForCheck();
      },
      error: (error: unknown) => {
        console.error('Unable to load pizzas.', error);
        this.pizzaError = 'Unable to load ContosoPizza menu. Please try again later.';
        this.cdr.markForCheck();
      },
    });
  }

  handleAddPizza(newPizza: Omit<Pizza, 'id'>): void {
    this.pizzaService.create(newPizza).subscribe({
      next: () => this.loadPizzas(),
      error: (error: unknown) => {
        console.error('Unable to create pizza.', error);
        this.pizzaError = 'Unable to add pizza.';
        this.cdr.markForCheck();
      },
    });
  }

  handleTogglePizza(updatedPizza: Pizza): void {
    this.pizzaService.update(updatedPizza).subscribe({
      next: () => this.loadPizzas(),
      error: (error: unknown) => {
        console.error('Unable to update pizza.', error);
        this.pizzaError = 'Unable to update pizza.';
        this.cdr.markForCheck();
      },
    });
  }

  handleDeletePizza(id: number): void {
    this.pizzaService.delete(id).subscribe({
      next: () => this.loadPizzas(),
      error: (error: unknown) => {
        console.error('Unable to delete pizza.', error);
        this.pizzaError = 'Unable to delete pizza.';
        this.cdr.markForCheck();
      },
    });
  }
}
