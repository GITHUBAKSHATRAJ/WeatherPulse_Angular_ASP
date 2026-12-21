import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HelloWorldCard } from './hello-world-card';

describe('HelloWorldCard', () => {
  let component: HelloWorldCard;
  let fixture: ComponentFixture<HelloWorldCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HelloWorldCard],
    }).compileComponents();

    fixture = TestBed.createComponent(HelloWorldCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create the HelloWorldCard component', () => {
    expect(component).toBeTruthy();
    expect(component.heading).toBe('Hello World!');
  });
});
