import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ManifestacaoRecebida } from './manifestacao-recebida';

describe('ManifestacaoRecebida', () => {
  let component: ManifestacaoRecebida;
  let fixture: ComponentFixture<ManifestacaoRecebida>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManifestacaoRecebida],
    }).compileComponents();

    fixture = TestBed.createComponent(ManifestacaoRecebida);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
