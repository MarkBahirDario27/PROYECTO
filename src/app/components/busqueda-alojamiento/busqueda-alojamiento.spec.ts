import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BusquedaAlojamientoComponent } from './busqueda-alojamiento';

describe('BusquedaAlojamiento', () => {
  let component: BusquedaAlojamientoComponent;
  let fixture: ComponentFixture<BusquedaAlojamientoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BusquedaAlojamientoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BusquedaAlojamientoComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
