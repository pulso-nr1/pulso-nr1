import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EscutaEnviada } from './escuta-enviada';

describe('EscutaEnviada', () => {
  let component: EscutaEnviada;
  let fixture: ComponentFixture<EscutaEnviada>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EscutaEnviada],
    }).compileComponents();

    fixture = TestBed.createComponent(EscutaEnviada);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
