import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { App } from './app';
import { DashboardStats } from './components/dashboard-stats/dashboard-stats';
import { Hello } from './components/hello/hello';
import { HelloWorldCard } from './components/hello-world-card/hello-world-card';
import { PizzaForm } from './components/pizza-form/pizza-form';
import { PizzaList } from './components/pizza-list/pizza-list';
import { WeatherForecastList } from './components/weather-forecast-list/weather-forecast-list';
import { Pizza } from './models/pizza.model';
import { WeatherForecast } from './models/weather-forecast.model';

describe('App', () => {
  let component: App;
  let fixture: ComponentFixture<App>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [
        App,
        Hello,
        HelloWorldCard,
        DashboardStats,
        WeatherForecastList,
        PizzaForm,
        PizzaList,
      ],
      imports: [HttpClientTestingModule, FormsModule],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(App);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create the app', () => {
    expect(component).toBeTruthy();
  });

  it('should retrieve weather forecasts and pizzas from the server', () => {
    const mockForecasts: WeatherForecast[] = [
      { date: '2026-12-22', temperatureC: 20, temperatureF: 68, summary: 'Mild' },
      { date: '2026-12-23', temperatureC: 25, temperatureF: 77, summary: 'Warm' },
    ];
    const mockPizzas: Pizza[] = [
      { id: 1, name: 'Classic Italian', isGlutenFree: false },
      { id: 2, name: 'Veggie', isGlutenFree: true },
    ];

    component.ngOnInit();

    const weatherReq = httpMock.expectOne('/weatherforecast?days=7');
    expect(weatherReq.request.method).toEqual('GET');
    weatherReq.flush(mockForecasts);

    const pizzaReq = httpMock.expectOne('/pizza');
    expect(pizzaReq.request.method).toEqual('GET');
    pizzaReq.flush(mockPizzas);

    expect(component.forecasts).toEqual(mockForecasts);
    expect(component.pizzas).toEqual(mockPizzas);
    expect(component.glutenFreeCount).toBe(1);
  });
});
