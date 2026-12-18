import { Component } from '@angular/core';

@Component({
  selector: 'app-hello',
  standalone: false,
  templateUrl: './hello.html',
  styleUrl: './hello.css',
})
export class Hello {
  title = 'Welcome to WeatherPulse';
  message = 'Full-Stack Angular & ASP.NET Core Weather Dashboard — by Akshat Raj';
}
