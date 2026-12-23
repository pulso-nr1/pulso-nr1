import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Escuta } from './escuta';

describe('Escuta', () => {
  let component: Escuta;
  let fixture: ComponentFixture<Escuta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Escuta],
    }).compileComponents();

    fixture = TestBed.createComponent(Escuta);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
