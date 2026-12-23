import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Pontos } from './pontos';

describe('Pontos', () => {
  let component: Pontos;
  let fixture: ComponentFixture<Pontos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pontos],
    }).compileComponents();

    fixture = TestBed.createComponent(Pontos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
