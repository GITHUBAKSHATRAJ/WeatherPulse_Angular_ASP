import { HttpClientModule } from '@angular/common/http';
import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { DashboardStats } from './components/dashboard-stats/dashboard-stats';
import { Hello } from './components/hello/hello';
import { HelloWorldCard } from './components/hello-world-card/hello-world-card';
import { PizzaForm } from './components/pizza-form/pizza-form';
import { PizzaList } from './components/pizza-list/pizza-list';
import { WeatherForecastList } from './components/weather-forecast-list/weather-forecast-list';

@NgModule({
  declarations: [
    App,
    Hello,
    HelloWorldCard,
    DashboardStats,
    WeatherForecastList,
    PizzaForm,
    PizzaList,
  ],
  imports: [BrowserModule, HttpClientModule, FormsModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
