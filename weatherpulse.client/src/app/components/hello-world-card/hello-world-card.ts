import { Component } from '@angular/core';

@Component({
  selector: 'app-hello-world-card',
  standalone: false,
  templateUrl: './hello-world-card.html',
  styleUrl: './hello-world-card.css',
})
export class HelloWorldCard {
  readonly badge = 'UI Component';
  readonly heading = 'Hello World!';
  readonly subtitle = 'WeatherPulse clean MVC Angular + ASP.NET Core starter card.';
}
