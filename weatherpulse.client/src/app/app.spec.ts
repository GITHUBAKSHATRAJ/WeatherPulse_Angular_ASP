import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { App } from './app';
import { HelloWorldCard } from './components/hello-world-card/hello-world-card';
import { Hello } from './components/hello/hello';
import { WeatherForecast } from './models/weather-forecast.model';

describe('App', () => {
  let component: App;
  let fixture: ComponentFixture<App>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [App, Hello, HelloWorldCard],
      imports: [HttpClientTestingModule],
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

  it('should retrieve weather forecasts from the server', () => {
    const mockForecasts: WeatherForecast[] = [
      { date: '2026-12-22', temperatureC: 20, temperatureF: 68, summary: 'Mild' },
      { date: '2026-12-23', temperatureC: 25, temperatureF: 77, summary: 'Warm' },
    ];

    component.ngOnInit();

    const req = httpMock.expectOne('/weatherforecast?days=7');
    expect(req.request.method).toEqual('GET');
    req.flush(mockForecasts);

    expect(component.forecasts).toEqual(mockForecasts);
  });
});
