import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetallesAlojamiento } from './detalles-alojamiento';

describe('DetallesAlojamiento', () => {
  let component: DetallesAlojamiento;
  let fixture: ComponentFixture<DetallesAlojamiento>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetallesAlojamiento]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetallesAlojamiento);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
