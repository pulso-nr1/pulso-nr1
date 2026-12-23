import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Manifestar } from './manifestar';

describe('Manifestar', () => {
  let component: Manifestar;
  let fixture: ComponentFixture<Manifestar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Manifestar],
    }).compileComponents();

    fixture = TestBed.createComponent(Manifestar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
