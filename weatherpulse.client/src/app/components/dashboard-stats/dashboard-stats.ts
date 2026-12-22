import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-dashboard-stats',
  standalone: false,
  templateUrl: './dashboard-stats.html',
  styleUrl: './dashboard-stats.css',
})
export class DashboardStats {
  @Input() forecastCount = 0;
  @Input() pizzaCount = 0;
  @Input() glutenFreeCount = 0;
}
