import { Component, EventEmitter, Input, Output } from '@angular/core';
import { WeatherForecast } from '../../models/weather-forecast.model';

@Component({
  selector: 'app-weather-forecast-list',
  standalone: false,
  templateUrl: './weather-forecast-list.html',
  styleUrl: './weather-forecast-list.css',
})
export class WeatherForecastList {
  @Input() forecasts: WeatherForecast[] | null = null;
  @Input() errorMessage: string | null = null;
  @Output() refresh = new EventEmitter<void>();

  onRefresh(): void {
    this.refresh.emit();
  }
}
