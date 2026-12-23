import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Devolutivas } from './devolutivas';

describe('Devolutivas', () => {
  let component: Devolutivas;
  let fixture: ComponentFixture<Devolutivas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Devolutivas],
    }).compileComponents();

    fixture = TestBed.createComponent(Devolutivas);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
