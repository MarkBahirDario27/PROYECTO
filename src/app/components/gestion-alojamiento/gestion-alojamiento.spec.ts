import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionAlojamientoComponent } from './gestion-alojamiento';

describe('GestionAlojamiento', () => {
  let component: GestionAlojamientoComponent;
  let fixture: ComponentFixture<GestionAlojamientoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestionAlojamientoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GestionAlojamientoComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
