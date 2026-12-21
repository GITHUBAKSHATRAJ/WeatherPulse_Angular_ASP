import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { WeatherForecast } from './models/weather-forecast.model';
import { WeatherService } from './services/weather.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css',
})
export class App implements OnInit {
  public forecasts: WeatherForecast[] | null = null;
  public errorMessage: string | null = null;

  constructor(
    private readonly weatherService: WeatherService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadForecasts();
  }

  loadForecasts(): void {
    this.errorMessage = null;
    this.weatherService.getForecasts(7).subscribe({
      next: (result) => {
        this.forecasts = result;
        this.cdr.markForCheck();
      },
      error: (error: unknown) => {
        console.error('Unable to load weather forecasts.', error);
        this.errorMessage = 'Unable to load weather forecasts. Please try again later.';
        this.cdr.markForCheck();
      },
    });
  }

  refreshForecasts(): void {
    this.forecasts = null;
    this.loadForecasts();
  }
}
